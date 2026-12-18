from sqlalchemy import Column, Integer, String, ForeignKey, DateTime, Enum as SQLAlchemyEnum
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from datetime import datetime
import enum
from database import Base

# Definimos los estados del escaneo según tu documento
class EstadoEscaneo(enum.Enum):
    PENDIENTE = "PENDIENTE"
    CONFIRMADO = "CONFIRMADO"
    CANCELADO = "CANCELADO"

class Rol(Base):
    __tablename__ = "roles"
    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(50), unique=True)
    usuarios = relationship("Usuario", back_populates="rol")

class Usuario(Base):
    __tablename__ = "usuarios"
    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(100))
    email = Column(String(100), unique=True, index=True)
    password_hash = Column(String(255))
    rol_id = Column(Integer, ForeignKey("roles.id"))
    rol = relationship("Rol", back_populates="usuarios")
    escaneos = relationship("Escaneo", back_populates="usuario")

class Categoria(Base):
    __tablename__ = "categorias"
    id = Column(Integer, primary_key=True, index=True)
    nombre = Column(String(100))
    descripcion = Column(String(255))
    productos = relationship("Producto", back_populates="categoria")

class Producto(Base):
    __tablename__ = "productos"
    id = Column(Integer, primary_key=True, index=True)
    categoria_id = Column(Integer, ForeignKey("categorias.id"))
    nombre = Column(String(150))
    sku = Column(String(50), unique=True)
    stock_actual = Column(Integer, default=0)
    unidades_por_paquete = Column(Integer)
    etiqueta_yolo = Column(String(100), unique=True)
    categoria = relationship("Categoria", back_populates="productos")
    detalles = relationship("DetalleEscaneo", back_populates="producto")

class Escaneo(Base):
    __tablename__ = "escaneos"
    id = Column(Integer, primary_key=True, index=True)
    usuario_id = Column(Integer, ForeignKey("usuarios.id"))
    imagen_path = Column(String(255))
    estado = Column(SQLAlchemyEnum(EstadoEscaneo), default=EstadoEscaneo.PENDIENTE)
    fecha_escaneo = Column(DateTime, default=datetime.utcnow)
    usuario = relationship("Usuario", back_populates="escaneos")
    detalles = relationship("DetalleEscaneo", back_populates="escaneo")

class DetalleEscaneo(Base):
    __tablename__ = "detalle_escaneo"
    id = Column(Integer, primary_key=True, index=True)
    escaneo_id = Column(Integer, ForeignKey("escaneos.id"))
    producto_id = Column(Integer, ForeignKey("productos.id"))
    cantidad_detectada = Column(Integer, default=0)
    escaneo = relationship("Escaneo", back_populates="detalles")
    producto = relationship("Producto", back_populates="detalles")


class Historial(Base):
    __tablename__ = "historial_escaneos"

    id = Column(Integer, primary_key=True, index=True)
    fecha = Column(DateTime(timezone=True), server_default=func.now())
    producto = Column(String(100))
    cantidad = Column(Integer)
    estado = Column(String(50)) # Puede ser: CONFIRMADO, CANCELADO, PENDIENTE