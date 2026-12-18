import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../Header";
import Footer from "../Footer";
import "../App.css";

export default function Historial() {
  const navigate = useNavigate();
  const [registros, setRegistros] = useState([]);

  useEffect(() => {
    const cargarHistorial = async () => {
      try {
        const respuesta = await fetch("http://localhost:8000/api/historial");
        if (respuesta.ok) {
          const data = await respuesta.json();
          setRegistros(data);
        }
      } catch (error) {
        console.error("Error al cargar el historial", error);
      }
    };
    cargarHistorial();
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", backgroundColor: "#121212", color: "white" }}>
      
      {/* 1. Header fijo arriba de margen a margen */}
      <Header />

      {/* 2. Contenido principal centrado */}
      <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "flex-start", padding: "40px 20px" }}>
        <div className="login-box" style={{ maxWidth: "900px", width: "100%", margin: 0, textAlign: "left" }}>
          
          <div style={{ textAlign: "center", marginBottom: "30px" }}>
            <h2 style={{ marginBottom: "5px" }}>Historial y Auditoría</h2>
            <p style={{ color: "#aaa" }}>Registro de escaneos y movimientos de stock</p>
          </div>

          {/* Tabla de Historial con desbordamiento adaptable */}
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "15px", textAlign: "left" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid #F40009", color: "#ddd" }}>
                  <th style={{ padding: "12px" }}>ID</th>
                  <th style={{ padding: "12px" }}>Fecha y Hora</th>
                  <th style={{ padding: "12px" }}>Producto Detectado</th>
                  <th style={{ padding: "12px" }}>Unidades</th>
                  <th style={{ padding: "12px", textAlign: "center" }}>Estado</th>
                </tr>
              </thead>
              <tbody>
                {registros.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ padding: "30px", textAlign: "center", color: "#888" }}>
                      Aún no hay escaneos registrados.
                    </td>
                  </tr>
                ) : (
                  registros.map((reg) => (
                    <tr key={reg.id} style={{ borderBottom: "1px solid #333" }}>
                      <td style={{ padding: "12px" }}>#{reg.id}</td>
                      <td style={{ padding: "12px", color: "#aaa" }}>
                        {new Date(reg.fecha).toLocaleString()}
                      </td>
                      <td style={{ padding: "12px", fontWeight: "bold" }}>{reg.producto}</td>
                      <td style={{ padding: "12px", fontWeight: "bold" }}>+{reg.cantidad}</td>
                      <td style={{ 
                        padding: "12px", 
                        fontWeight: "bold", 
                        textAlign: "center",
                        color: reg.estado === "CONFIRMADO" ? "#4CAF50" : reg.estado === "CANCELADO" ? "#F44336" : "#FFC107" 
                      }}>
                        {reg.estado}
                      </td>
                    </tr>
                  ))
                )}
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