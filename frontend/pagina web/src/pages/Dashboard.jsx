import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../Header";
import Footer from "../Footer";
import "../App.css";

export default function Dashboard() {
  const [stats, setStats] = useState({ totalProductos: 0, stockTotal: 0 });
  const navigate = useNavigate();

  useEffect(() => {
    const cargarDatos = async () => {
      try {
        const respuesta = await fetch("http://localhost:8000/api/productos");
        if (respuesta.ok) {
          const data = await respuesta.json();
          const totalUnicos = data.length;
          const stockAcumulado = data.reduce((suma, prod) => suma + prod.stock_actual, 0);
          setStats({ totalProductos: totalUnicos, stockTotal: stockAcumulado });
        }
      } catch (error) {
        console.error("Error al cargar el dashboard", error);
      }
    };
    cargarDatos();
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", backgroundColor: "#121212", color: "white" }}>
      
      {/* 1. Header fijo arriba de margen a margen */}
      <Header />

      {/* 2. Contenido principal centrado */}
      <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center", padding: "30px 20px" }}>
        <div className="login-box" style={{ maxWidth: "800px", width: "100%", textAlign: "center", margin: 0 }}>
          
          <h2 style={{ marginBottom: "5px" }}>Panel Principal</h2>
          <p style={{ color: "#aaa", marginBottom: "30px" }}>Resumen general de StockLens</p>
          
          {/* Tarjetas de Estadísticas */}
          <div style={{ display: "flex", justifyContent: "space-around", gap: "20px", flexWrap: "wrap" }}>
            
            <div style={{ backgroundColor: "#222", padding: "20px", borderRadius: "8px", width: "45%", minWidth: "220px", borderTop: "4px solid #F40009" }}>
              <h3>Tipos de Productos</h3>
              <p style={{ fontSize: "40px", fontWeight: "bold", margin: "10px 0", color: "#F40009" }}>
                {stats.totalProductos}
              </p>
              <small style={{ color: "#aaa" }}>Registrados en el catálogo</small>
            </div>

            <div style={{ backgroundColor: "#222", padding: "20px", borderRadius: "8px", width: "45%", minWidth: "220px", borderTop: "4px solid #F40009" }}>
              <h3>Stock Total</h3>
              <p style={{ fontSize: "40px", fontWeight: "bold", margin: "10px 0", color: "#F40009" }}>
                {stats.stockTotal}
              </p>
              <small style={{ color: "#aaa" }}>Unidades físicas en almacén</small>
            </div>

          </div>

          {/* Botones de Navegación Rápida */}
          <div style={{ marginTop: "40px", display: "flex", gap: "15px", justifyContent: "center", flexWrap: "wrap" }}>
            <button className="login-btn" style={{ width: "auto", padding: "10px 20px" }} onClick={() => navigate("/escaner")}>
              📷 Escáner
            </button>
            <button className="login-btn" style={{ width: "auto", padding: "10px 20px", backgroundColor: "#555" }} onClick={() => navigate("/inventario")}>
              📦 Inventario
            </button>
            <button className="login-btn" style={{ width: "auto", padding: "10px 20px", backgroundColor: "#4CAF50" }} onClick={() => navigate("/historial")}>
              📜 Historial
            </button>
            <button className="login-btn" style={{ width: "auto", padding: "10px 20px", backgroundColor: "#2196F3" }} onClick={() => navigate("/usuarios")}>
              👥 Usuarios
            </button>
          </div>

        </div>
      </div>

      {/* 3. Footer abajo pegado al suelo */}
      <Footer />

    </div>
  );
}