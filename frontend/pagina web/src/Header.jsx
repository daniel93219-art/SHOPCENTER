import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  return (
    <header style={{ 
      backgroundColor: "#B71C1C", 
      padding: "15px 30px", 
      display: "flex", 
      justifyContent: "space-between", 
      alignItems: "center", 
      color: "white",
      boxShadow: "0 2px 5px rgba(0,0,0,0.3)"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }} onClick={() => navigate("/dashboard")}>
        <span style={{ fontSize: "24px" }}>📦</span>
        <h2 style={{ margin: 0, fontWeight: "bold" }}>ShopCenter</h2>
      </div>
      <nav style={{ display: "flex", gap: "20px" }}>
        <button 
          onClick={() => navigate("/dashboard")} 
          style={{ background: "transparent", border: "none", color: "white", cursor: "pointer", fontSize: "16px" }}
        >
          Panel Principal
        </button>
        <button 
          onClick={() => navigate("/")} 
          style={{ background: "rgba(0,0,0,0.2)", border: "1px solid white", padding: "5px 15px", borderRadius: "5px", color: "white", cursor: "pointer" }}
        >
          Cerrar Sesión
        </button>
      </nav>
    </header>
  );
}

export default Header;