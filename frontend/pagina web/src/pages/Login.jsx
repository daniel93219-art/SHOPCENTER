import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../Header";
import Footer from "../Footer";
import "../App.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const manejarLogin = async (e) => {
    e.preventDefault();
    
    try {
      const respuesta = await fetch("http://localhost:8000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: email, password: password }),
      });

      if (respuesta.ok) {
        const data = await respuesta.json();
        alert(`¡Bienvenido ${data.usuario}! Rol: ${data.rol}`);
        navigate("/dashboard");
      } else {
        alert("Credenciales incorrectas. Intenta de nuevo.");
      }
    } catch (error) {
      alert("Error: No se pudo conectar con el servidor de Python.");
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", backgroundColor: "#121212", color: "white" }}>
      
      {/* 1. Header arriba de margen a margen (Opcional: puedes quitarlo si en el login no quieres que se vea la barra de navegación superior) */}
      <Header />

      {/* 2. Contenido principal centrado */}
      <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center", padding: "30px 20px" }}>
        <div className="login-box" style={{ maxWidth: "450px", width: "100%", textAlign: "center", margin: 0 }}>
          
          <h2 style={{ marginBottom: "5px" }}>Iniciar Sesión</h2>
          <p style={{ color: "#aaa", marginBottom: "30px" }}>Accede al sistema StockLens</p>

          <form onSubmit={manejarLogin} style={{ textAlign: "left" }}>
            
            <div className="input-group" style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", marginBottom: "8px", color: "#ccc" }}>Correo Electrónico:</label>
              <input 
                type="email" 
                placeholder="ejemplo@stocklens.com"
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
                style={{ width: "100%", padding: "10px", borderRadius: "5px", border: "1px solid #444", backgroundColor: "#222", color: "white", boxSizing: "border-box" }}
              />
            </div>

            <div className="input-group" style={{ marginBottom: "25px" }}>
              <label style={{ display: "block", marginBottom: "8px", color: "#ccc" }}>Contraseña:</label>
              <input 
                type="password" 
                placeholder="******"
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
                style={{ width: "100%", padding: "10px", borderRadius: "5px", border: "1px solid #444", backgroundColor: "#222", color: "white", boxSizing: "border-box" }}
              />
            </div>

            <button type="submit" className="login-btn" style={{ width: "100%", padding: "12px", cursor: "pointer", backgroundColor: "#F40009", color: "white", border: "none", borderRadius: "5px", fontWeight: "bold" }}>
              Ingresar
            </button>
            
          </form>

        </div>
      </div>

      {/* 3. Footer abajo pegado al suelo */}
      <Footer />

    </div>
  );
}