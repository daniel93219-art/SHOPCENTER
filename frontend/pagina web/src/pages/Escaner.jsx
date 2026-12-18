import { useState, useRef, useCallback } from 'react';
import { useNavigate } from "react-router-dom";
import Webcam from "react-webcam";
import Header from "../Header";
import Footer from "../Footer";
import '../App.css';

export default function Escaner() {
  const navigate = useNavigate();
  const webcamRef = useRef(null);
  const [imgSrc, setImgSrc] = useState(null);
  const [resultado, setResultado] = useState("");

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current.getScreenshot();
    setImgSrc(imageSrc);
    setResultado("");
  }, [webcamRef]);

  const enviarAlBackend = async () => {
    setResultado("Enviando foto al servidor...");
    
    try {
      const respuestaBase64 = await fetch(imgSrc);
      const blob = await respuestaBase64.blob();

      const formData = new FormData();
      formData.append("file", blob, "lata_escaneada.jpg");

      const response = await fetch("http://localhost:8000/api/scan", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      if (data.estado === "CONFIRMADO") {
        setResultado(`✅ ${data.producto} registrado. Nuevo stock: ${data.nuevo_stock}`); 
      } else {
        setResultado(`❌ ${data.producto}. No se sumó al inventario.`); 
      }
    } catch (error) {
      console.error("Error:", error);
      setResultado("Error: No se pudo conectar con el servidor de Python.");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", backgroundColor: "#121212", color: "white" }}>
      
      {/* 1. Header fijo arriba de margen a margen */}
      <Header />

      {/* 2. Contenido principal centrado */}
      <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "flex-start", padding: "40px 20px" }}>
        <div className="login-box" style={{ maxWidth: "600px", width: "100%", margin: 0, textAlign: "center" }}>
          
          <h2 style={{ marginBottom: "5px" }}>ShopCenter - Escáner</h2>
          <p style={{ color: "#aaa", marginBottom: "25px" }}>Enfoca la lata de la Leche Gloria aquí:</p>
          
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "20px" }}>
            <Webcam 
              audio={false} 
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              width={320} 
              videoConstraints={{ facingMode: "environment" }}
              style={{ borderRadius: "8px", border: "2px solid #444" }}
            />
          </div>
          
          <button 
            onClick={capture} 
            className="login-btn"
            style={{ width: "auto", padding: "10px 20px", cursor: "pointer", backgroundColor: "#F40009", border: "none", fontWeight: "bold" }}
          >
            📸 Tomar Foto
          </button>

          {imgSrc && (
            <div style={{ marginTop: "25px", borderTop: "1px solid #444", paddingTop: "20px" }}>
              <h3 style={{ marginBottom: "15px" }}>Captura lista:</h3>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: "15px" }}>
                <img src={imgSrc} alt="Captura" style={{ width: "280px", border: "2px solid #4CAF50", borderRadius: "8px" }} />
              </div>
              <button 
                onClick={enviarAlBackend} 
                className="login-btn"
                style={{ width: "auto", padding: "10px 20px", cursor: "pointer", backgroundColor: "#007bff", border: "none", fontWeight: "bold" }}
              >
                🤖 Analizar con IA (YOLO)
              </button>
            </div>
          )}

          {resultado && (
            <h3 style={{ marginTop: "20px", color: resultado.includes("✅") ? "#4CAF50" : "#ffeb3b", fontSize: "16px" }}>
              {resultado}
            </h3>
          )}
          
          {/* Botón de Retorno */}
          <div style={{ marginTop: "30px" }}>
            <button 
              className="login-btn" 
              style={{ width: "auto", padding: "10px 20px", backgroundColor: "#555", cursor: "pointer", border: "none" }} 
              onClick={() => navigate("/dashboard")}
            >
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