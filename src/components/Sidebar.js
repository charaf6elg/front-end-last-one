import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import './Sidebar.css';

function Sidebar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // 1. Supprimer les données d'authentification du localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userData');

    // 2. Rediriger vers la page de login
    navigate('/login');

    // 3. Rafraîchir pour nettoyer l'état de l'application
    window.location.reload();
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">Menu Responsable</div>
      
      <ul className="sidebar-menu">
        <li>
          <NavLink to="/responsable" className={({ isActive }) => isActive ? 'active' : ''}>
            📊 Demandes
          </NavLink>
        </li>
        <li>
          <NavLink to="/produits" className={({ isActive }) => isActive ? 'active' : ''}>
            📦 Produits
          </NavLink>
        </li>
        <li>
          <NavLink to="/utilisateurs" className={({ isActive }) => isActive ? 'active' : ''}>
            👤 Utilisateurs
          </NavLink>
        </li>
        <li>
          <NavLink to="/fournisseurs" className={({ isActive }) => isActive ? 'active' : ''}>
            🏢 Fournisseurs
          </NavLink>
        </li>
        <li>
          <NavLink to="/reset-password" className={({ isActive }) => isActive ? 'active' : ''}>
            ⚙️ Paramètres
          </NavLink>
        </li>
      </ul>

      {/* Bouton de déconnexion fixé en bas */}
      <div className="logout-container">
        <button onClick={handleLogout} className="logout-button">
          🚪 Déconnexion
        </button>
      </div>
    </div>
  );
}

export default Sidebar;