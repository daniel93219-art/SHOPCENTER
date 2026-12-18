from fastapi import FastAPI, File, UploadFile, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from passlib.context import CryptContext
from pydantic import BaseModel
from ultralytics import YOLO
from PIL import Image
import io
import os

import models
from database import engine, get_db

# Esta línea crea las tablas en la base de datos automáticamente
models.Base.metadata.create_all(bind=engine)

# Ruta segura hacia best.pt dentro de la carpeta backend/ (o sobrescribible por env)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.getenv("YOLO_MODEL_PATH", os.path.join(BASE_DIR, "best.pt"))
modelo_yolo = YOLO(MODEL_PATH)

# Mapeo de las clases que detectará tu modelo entrenado -> datos del producto en StockLens
# Las claves deben coincidir exactamente con los nombres en modelo_yolo.names / data.yaml
CATALOGO_LATAS = {
    "Leche Gloria Roja": {
        "nombre": "Leche Gloria Roja (Entera)",
        "sku": "GLR-ROJA-YOLO",
        "etiqueta_yolo": "Leche Gloria Roja",
    },
    "Leche Gloria Amarilla": {
        "nombre": "Leche Gloria Amarilla (Light)",
        "sku": "GLR-AMAR-YOLO",
        "etiqueta_yolo": "Leche Gloria Amarilla",
    },
    "Leche Gloria Morada": {
        "nombre": "Leche Gloria Morada (Sin Lactosa)",
        "sku": "GLR-MORA-YOLO",
        "etiqueta_yolo": "Leche Gloria Morada",
    },
}

app = FastAPI(title="ShopCenter API")

# Permite que tu frontend en React (local y Vercel) se conecte sin bloqueos
allowed_origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "https://tu-proyecto.vercel.app",
]

extra_origins = os.getenv("FRONTEND_URL", "")
if extra_origins:
    for origin in extra_origins.split(","):
        origin = origin.strip()
        if origin and origin not in allowed_origins:
            allowed_origins.append(origin)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Carpeta de subida: en Render/Linux usa /tmp/uploads si no se indica UPLOAD_DIR
default_upload_dir = "/tmp/uploads" if os.path.exists("/tmp") else os.path.join(BASE_DIR, "uploads")
UPLOAD_DIR = os.getenv("UPLOAD_DIR", default_upload_dir)
os.makedirs(UPLOAD_DIR, exist_ok=True)


@app.get("/")
def read_root():
    return {
        "mensaje": "¡El servidor backend de StockLens está funcionando!",
        "clases_modelo": modelo_yolo.names,
    }


@app.post("/api/scan")
async def escanear_producto(file: UploadFile = File(...), db: Session = Depends(get_db)):
    # 1. Leer la imagen física enviada desde React
    imagen_bytes = await file.read()
    imagen = Image.open(io.BytesIO(imagen_bytes)).convert("RGB")

    # 2. Analizar la imagen con la IA
    resultados = modelo_yolo(imagen)

    # 3. Buscar si la IA detectó alguna de las latas configuradas
    clase_detectada = None
    mayor_confianza = 0.0

    for r in resultados:
        for box in r.boxes:
            nombre_clase = modelo_yolo.names[int(box.cls[0])]
            confianza = float(box.conf[0])
            if nombre_clase in CATALOGO_LATAS and confianza > mayor_confianza:
                mayor_confianza = confianza
                clase_detectada = nombre_clase

    lata_detectada = clase_detectada is not None
    info_lata = CATALOGO_LATAS.get(clase_detectada) if lata_detectada else None

    # 4. Definir etiqueta para inventario e historial
    if lata_detectada:
        etiqueta_detectada = info_lata["etiqueta_yolo"]
    else:
        etiqueta_detectada = "Objeto Desconocido"

    # 5. Actualizar la Base de Datos
    producto = db.query(models.Producto).filter(
        models.Producto.etiqueta_yolo == etiqueta_detectada
    ).first()

    # Crea el producto automáticamente si es una lata válida y aún no existe en la tabla productos
    if not producto and lata_detectada:
        producto = models.Producto(
            nombre=info_lata["nombre"],
            sku=info_lata["sku"],
            etiqueta_yolo=info_lata["etiqueta_yolo"],
            stock_actual=0,
        )
        db.add(producto)
        db.commit()
        db.refresh(producto)

    estado_scan = "CANCELADO"
    nuevo_stock = 0

    if lata_detectada and producto:
        producto.stock_actual += 1
        estado_scan = "CONFIRMADO"
        nuevo_stock = producto.stock_actual

    # Registrar en Auditoría
    nuevo_registro = models.Historial(
        producto=info_lata["nombre"] if lata_detectada else etiqueta_detectada,
        cantidad=1 if lata_detectada else 0,
        estado=estado_scan,
    )

    db.add(nuevo_registro)
    db.commit()

    return {
        "mensaje": "Escaneo procesado",
        "producto": info_lata["nombre"] if lata_detectada else etiqueta_detectada,
        "clase_yolo": clase_detectada,
        "confianza": round(mayor_confianza, 2) if lata_detectada else 0.0,
        "nuevo_stock": nuevo_stock,
        "estado": estado_scan,
    }


# --- CONFIGURACIÓN DE LOGIN ---
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


class LoginRequest(BaseModel):
    email: str
    password: str


@app.post("/api/login")
def iniciar_sesion(req: LoginRequest, db: Session = Depends(get_db)):
    usuario = db.query(models.Usuario).filter(models.Usuario.email == req.email).first()

    if not usuario or not pwd_context.verify(req.password, usuario.password_hash):
        raise HTTPException(status_code=400, detail="Credenciales incorrectas")

    return {
        "mensaje": "Login exitoso",
        "usuario": usuario.nombre,
        "rol": usuario.rol.nombre,
    }


# --- RUTAS DE INVENTARIO ---
@app.get("/api/productos")
def obtener_productos(db: Session = Depends(get_db)):
    productos = db.query(models.Producto).all()
    return productos


# --- RUTAS DE HISTORIAL ---
@app.get("/api/historial")
def obtener_historial(db: Session = Depends(get_db)):
    registros = db.query(models.Historial).order_by(models.Historial.fecha.desc()).all()
    return registros


# --- RUTAS DE USUARIOS ---
@app.get("/api/usuarios")
def obtener_usuarios(db: Session = Depends(get_db)):
    usuarios = db.query(models.Usuario).all()

    resultado = []
    for u in usuarios:
        resultado.append({
            "id": u.id,
            "nombre": u.nombre,
            "email": u.email,
            "rol": u.rol.nombre if u.rol else "Sin rol",
        })
    return resultado


class UsuarioNuevo(BaseModel):
    nombre: str
    email: str
    password: str
    rol_id: int


@app.post("/api/usuarios")
def crear_usuario(user: UsuarioNuevo, db: Session = Depends(get_db)):
    hashed_password = pwd_context.hash(user.password)
    nuevo_usuario = models.Usuario(
        nombre=user.nombre,
        email=user.email,
        password_hash=hashed_password,
        rol_id=user.rol_id,
    )
    db.add(nuevo_usuario)
    db.commit()
    return {"mensaje": "Usuario creado con éxito"}


@app.delete("/api/usuarios/{user_id}")
def eliminar_usuario(user_id: int, db: Session = Depends(get_db)):
    usuario = db.query(models.Usuario).filter(models.Usuario.id == user_id).first()
    if not usuario:
        raise HTTPException(status_code=404, detail="Usuario no encontrado")

    db.delete(usuario)
    db.commit()
    return {"mensaje": "Usuario eliminado"}