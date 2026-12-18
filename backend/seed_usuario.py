from database import SessionLocal
import models
from passlib.context import CryptContext

# Configuramos el encriptador
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
db = SessionLocal()

try:
    # 1. Buscamos el rol de Administrador que creamos antes
    rol_admin = db.query(models.Rol).filter(models.Rol.nombre == "Administrador").first()
    
    # 2. Encriptamos la clave "123456"
    clave_segura = pwd_context.hash("123456")
    
    # 3. Creamos el usuario
    nuevo_usuario = models.Usuario(
        nombre="Admin Principal",
        email="admin@stocklens.com",
        password_hash=clave_segura,
        rol_id=rol_admin.id
    )
    db.add(nuevo_usuario)
    db.commit()
    print("¡Usuario administrador creado con éxito en MySQL!")
except Exception as e:
    print(f"Error: {e}")
    db.rollback()
finally:
    db.close()