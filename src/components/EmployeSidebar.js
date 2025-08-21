import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Sidebar.css";

export default function EmployeSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userData");
    navigate("/login");
    window.location.reload();
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">Menu Employé</div>

      <ul className="sidebar-menu">
        <li>
          <NavLink
            to="/employe/demandes"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            📋 Mes demandes
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/employe/parametres"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            ⚙️ Paramètres
          </NavLink>
        </li>
      </ul>

      {/* Bouton déconnexion en bas */}
      <div className="logout-container">
        <button onClick={handleLogout} className="logout-button">
          🚪 Déconnexion
        </button>
      </div>
    </div>
  );
}
