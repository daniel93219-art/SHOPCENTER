import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../Header";
import Footer from "../Footer";
import "../App.css";

export default function Usuarios() {
  const navigate = useNavigate();
  const [usuarios, setUsuarios] = useState([]);
  
  // Estados para el CRUD
  const [mostrarForm, setMostrarForm] = useState(false);
  const [nuevoUser, setNuevoUser] = useState({ nombre: "", email: "", password: "", rol_id: 2 }); // 2 = Almacenero por defecto

  const cargarUsuarios = async () => {
    try {
      const respuesta = await fetch("http://localhost:8000/api/usuarios");
      if (respuesta.ok) {
        const data = await respuesta.json();
        setUsuarios(data);
      }
    } catch (error) {
      console.error("Error al cargar los usuarios", error);
    }
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  // Función para CREAR usuario
  const manejarCrear = async (e) => {
    e.preventDefault();
    try {
      const respuesta = await fetch("http://localhost:8000/api/usuarios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoUser),
      });

      if (respuesta.ok) {
        setMostrarForm(false);
        setNuevoUser({ nombre: "", email: "", password: "", rol_id: 2 });
        cargarUsuarios();
      } else {
        alert("Hubo un error al crear el usuario.");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  // Función para ELIMINAR usuario
  const manejarEliminar = async (id) => {
    if (!window.confirm("¿Estás seguro de que deseas eliminar este usuario?")) return;
    
    try {
      const respuesta = await fetch(`http://localhost:8000/api/usuarios/${id}`, {
        method: "DELETE",
      });
      if (respuesta.ok) {
        cargarUsuarios();
      }
    } catch (error) {
      console.error("Error al eliminar:", error);
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh", backgroundColor: "#121212", color: "white" }}>
      
      {/* 1. Header fijo arriba de margen a margen */}
      <Header />

      {/* 2. Contenido principal centrado */}
      <div style={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "flex-start", padding: "40px 20px" }}>
        <div className="login-box" style={{ maxWidth: "900px", width: "100%", margin: 0, textAlign: "left" }}>
          
          <div style={{ textAlign: "center", marginBottom: "30px" }}>
            <h2 style={{ marginBottom: "5px" }}>Gestión de Usuarios</h2>
            <p style={{ color: "#aaa" }}>Administración del personal de StockLens</p>
          </div>

          {/* Botón para mostrar/ocultar el formulario */}
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "20px" }}>
            <button 
              className="login-btn" 
              onClick={() => setMostrarForm(!mostrarForm)}
              style={{ width: "auto", padding: "10px 15px", backgroundColor: mostrarForm ? "#555" : "#4CAF50", border: "none", cursor: "pointer" }}
            >
              {mostrarForm ? "Cancelar" : "+ Nuevo Usuario"}
            </button>
          </div>

          {/* Formulario de Creación (Desplegable) */}
          {mostrarForm && (
            <form onSubmit={manejarCrear} style={{ backgroundColor: "#222", padding: "20px", borderRadius: "8px", marginBottom: "25px", border: "1px solid #444" }}>
              <h3 style={{ marginTop: 0, marginBottom: "15px", color: "#F40009" }}>Crear Nuevo Empleado</h3>
              
              <div style={{ display: "flex", gap: "15px", marginBottom: "15px", flexWrap: "wrap" }}>
                <input 
                  type="text" 
                  placeholder="Nombre completo" 
                  required 
                  style={{ flex: 1, minWidth: "200px", padding: "10px", borderRadius: "5px", border: "1px solid #444", backgroundColor: "#111", color: "white", boxSizing: "border-box" }} 
                  value={nuevoUser.nombre} 
                  onChange={(e) => setNuevoUser({...nuevoUser, nombre: e.target.value})} 
                />
                <input 
                  type="email" 
                  placeholder="Correo electrónico" 
                  required 
                  style={{ flex: 1, minWidth: "200px", padding: "10px", borderRadius: "5px", border: "1px solid #444", backgroundColor: "#111", color: "white", boxSizing: "border-box" }} 
                  value={nuevoUser.email} 
                  onChange={(e) => setNuevoUser({...nuevoUser, email: e.target.value})} 
                />
              </div>

              <div style={{ display: "flex", gap: "15px", marginBottom: "20px", flexWrap: "wrap" }}>
                <input 
                  type="password" 
                  placeholder="Contraseña segura" 
                  required 
                  style={{ flex: 1, minWidth: "200px", padding: "10px", borderRadius: "5px", border: "1px solid #444", backgroundColor: "#111", color: "white", boxSizing: "border-box" }} 
                  value={nuevoUser.password} 
                  onChange={(e) => setNuevoUser({...nuevoUser, password: e.target.value})} 
                />
                <select 
                  style={{ flex: 1, minWidth: "200px", padding: "10px", borderRadius: "5px", border: "1px solid #444", backgroundColor: "#111", color: "white", boxSizing: "border-box" }} 
                  value={nuevoUser.rol_id} 
                  onChange={(e) => setNuevoUser({...nuevoUser, rol_id: parseInt(e.target.value)})}
                >
                  <option value={1}>Administrador</option>
                  <option value={2}>Almacenero</option>
                </select>
              </div>

              <button type="submit" className="login-btn" style={{ width: "auto", padding: "10px 20px", backgroundColor: "#F40009", border: "none", cursor: "pointer", fontWeight: "bold" }}>
                Guardar Usuario
              </button>
            </form>
          )}

          {/* Tabla de Usuarios */}
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "15px", textAlign: "left" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid #F40009", color: "#ddd" }}>
                  <th style={{ padding: "12px" }}>ID</th>
                  <th style={{ padding: "12px" }}>Nombre</th>
                  <th style={{ padding: "12px" }}>Correo</th>
                  <th style={{ padding: "12px" }}>Rol</th>
                  <th style={{ padding: "12px", textAlign: "center" }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map((user) => (
                  <tr key={user.id} style={{ borderBottom: "1px solid #333" }}>
                    <td style={{ padding: "12px" }}>{user.id}</td>
                    <td style={{ padding: "12px", fontWeight: "bold" }}>{user.nombre}</td>
                    <td style={{ padding: "12px", color: "#aaa" }}>{user.email}</td>
                    <td style={{ padding: "12px", color: user.rol === "Administrador" ? "#F40009" : "#4CAF50", fontWeight: "bold" }}>
                      {user.rol}
                    </td>
                    <td style={{ padding: "12px", textAlign: "center" }}>
                      <button 
                        onClick={() => manejarEliminar(user.id)}
                        style={{ backgroundColor: "#F44336", color: "white", border: "none", padding: "6px 12px", borderRadius: "5px", cursor: "pointer" }}
                        title="Eliminar usuario"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Botón de Retorno */}
          <div style={{ marginTop: "30px", textAlign: "center" }}>
            <button className="login-btn" style={{ width: "auto", padding: "10px 20px", backgroundColor: "#555" }} onClick={() => navigate("/dashboard")}>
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