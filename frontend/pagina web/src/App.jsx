import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Importamos todas tus vistas
import Login from './pages/Login';
import Escaner from './pages/Escaner';
import Dashboard from './pages/Dashboard';
import Inventario from './pages/Inventario';
import Historial from './pages/Historial';
import Usuarios from './pages/Usuarios';

function App() {
  return (
    <Router>
      <Routes>
        {/* Redirigimos la página principal automáticamente al login */}
        <Route path="/" element={<Navigate to="/login" />} />
        
        {/* Aquí están las 6 rutas exactas de tu documento técnico */}
        <Route path="/login" element={<Login />} />
        <Route path="/escaner" element={<Escaner />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/inventario" element={<Inventario />} />
        <Route path="/historial" element={<Historial />} />
        <Route path="/usuarios" element={<Usuarios />} />
      </Routes>
    </Router>
  );
}

export default App;