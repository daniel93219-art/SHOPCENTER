import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../Header";
import Footer from "../Footer";
import "../App.css";

export default function Inventario() {
  const [productos, setProductos] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const respuesta = await fetch("http://localhost:8000/api/productos");
        if (respuesta.ok) {
          const data = await respuesta.json();
          setProductos(data);
        }
      } catch (error) {
        console.error("Error al conectar con el servidor", error);
      }
    };

    cargarProductos();
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", backgroundColor: "#121212", color: "white" }}>
      
      {/* 1. Header fijo arriba de margen a margen */}
      <Header />

      {/* 2. Contenido principal centrado */}
      <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "flex-start", padding: "40px 20px" }}>
        <div className="login-box" style={{ maxWidth: "900px", width: "100%", margin: 0, textAlign: "left" }}>
          
          <div style={{ textAlign: "center", marginBottom: "30px" }}>
            <h2 style={{ marginBottom: "5px" }}>Catálogo e Inventario</h2>
            <p style={{ color: "#aaa" }}>Control de stock y productos registrados en el sistema</p>
          </div>
          
          {/* Tabla de Inventario con desbordamiento adaptable */}
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "15px", textAlign: "left" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid #F40009", color: "#ddd" }}>
                  <th style={{ padding: "12px" }}>ID</th>
                  <th style={{ padding: "12px" }}>Producto</th>
                  <th style={{ padding: "12px" }}>SKU</th>
                  <th style={{ padding: "12px" }}>Etiqueta IA</th>
                  <th style={{ padding: "12px", textAlign: "center" }}>Stock (Unidades)</th>
                </tr>
              </thead>
              <tbody>
                {productos.map((prod) => (
                  <tr key={prod.id} style={{ borderBottom: "1px solid #333" }}>
                    <td style={{ padding: "12px" }}>{prod.id}</td>
                    <td style={{ padding: "12px", fontWeight: "bold" }}>{prod.nombre}</td>
                    <td style={{ padding: "12px", color: "#aaa" }}>{prod.sku}</td>
                    <td style={{ padding: "12px", color: "#F40009" }}>{prod.etiqueta_yolo}</td>
                    <td style={{ padding: "12px", fontWeight: "bold", fontSize: "18px", textAlign: "center", color: "#4CAF50" }}>
                      {prod.stock_actual}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Botón de Retorno */}
          <div style={{ marginTop: "30px", textAlign: "center" }}>
            <button className="login-btn" style={{ width: "auto", padding: "10px 20px", backgroundColor: "#555", cursor: "pointer" }} onClick={() => navigate("/dashboard")}>
              ⬅ Volver al Panel Principal
            </button>
          </div>

        </div>
      </div>

      {/* 3. Footer abajo pegado al suelo */}
      <Footer />

    </div>
  );
}