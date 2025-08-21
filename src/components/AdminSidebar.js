// src/components/AdminSidebar.js
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Sidebar.css"; // même fichier CSS partagé pour tous les sidebars

export default function AdminSidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // nettoyer le stockage local (token, rôle, données utilisateur...)
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userData");

    // rediriger vers la page de login
    navigate("/login");

    // reload optionnel pour réinitialiser l'état global de l'app
    window.location.reload();
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">Menu Directeur</div>

      <ul className="sidebar-menu">
        <li>
          <NavLink to="/admin/demandes" className={({ isActive }) => (isActive ? "active" : "")}>
            📋 Demandes
          </NavLink>
        </li>
        <li>
          <NavLink to="/admin/parametres" className={({ isActive }) => (isActive ? "active" : "")}>
            ⚙️ Paramètres
          </NavLink>
        </li>
        {/* Ajoute d'autres liens admin si besoin */}
      </ul>

      {/* Bouton Déconnexion aligné en bas (même style que le responsable) */}
      <div className="logout-container">
        <button onClick={handleLogout} className="logout-button">
          🚪 Déconnexion
        </button>
      </div>
    </div>
  );
}
