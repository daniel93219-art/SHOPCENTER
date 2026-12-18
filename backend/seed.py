from database import SessionLocal
import models

db = SessionLocal()

try:
    # 1. Rol de Administrador (evita duplicados si ya existe)
    rol_admin = db.query(models.Rol).filter(models.Rol.nombre == "Administrador").first()
    if not rol_admin:
        rol_admin = models.Rol(nombre="Administrador")
        db.add(rol_admin)
        db.commit()
        db.refresh(rol_admin)

    # 2. Categoría para las latas Gloria (evita duplicados si ya existe)
    cat_lacteos = db.query(models.Categoria).filter(models.Categoria.nombre == "Lácteos").first()
    if not cat_lacteos:
        cat_lacteos = models.Categoria(
            nombre="Lácteos",
            descripcion="Leches evaporadas en lata para conteo de inventario"
        )
        db.add(cat_lacteos)
        db.commit()
        db.refresh(cat_lacteos)

    # 3. Productos iniciales: Latas de Gloria (Roja, Amarilla y Morada)
    productos_gloria = [
        {
            "nombre": "Leche Gloria Roja (Entera)",
            "sku": "GLR-ROJA-YOLO",
            "etiqueta_yolo": "gloria_roja",
        },
        {
            "nombre": "Leche Gloria Amarilla (Light)",
            "sku": "GLR-AMAR-YOLO",
            "etiqueta_yolo": "gloria_amarilla",
        },
        {
            "nombre": "Leche Gloria Morada (Sin Lactosa)",
            "sku": "GLR-MORA-YOLO",
            "etiqueta_yolo": "gloria_morada",
        },
    ]

    for item in productos_gloria:
        existe = db.query(models.Producto).filter(
            models.Producto.etiqueta_yolo == item["etiqueta_yolo"]
        ).first()
        if not existe:
            nuevo_prod = models.Producto(
                categoria_id=cat_lacteos.id,
                nombre=item["nombre"],
                sku=item["sku"],
                stock_actual=0,
                unidades_por_paquete=1,
                etiqueta_yolo=item["etiqueta_yolo"],
            )
            db.add(nuevo_prod)

    db.commit()
    print("¡Datos iniciales de latas Gloria registrados con éxito en MySQL!")

except Exception as e:
    print(f"Ocurrió un error: {e}")
    db.rollback()
finally:
    db.close()