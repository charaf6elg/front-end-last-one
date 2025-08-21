import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import LoginPage from './components/Login.js';
import Responsable from './components/Responsable.js';
import Produits from './components/Produits.js';
import Utilisateurs from './components/Utilisateurs.js';
import Fournisseurs from './components/Fournisseurs.js';
import Sidebar from './components/Sidebar.js';
import AdminSidebar from './components/AdminSidebar.js';
import AdminDemandes from './components/AdminDemandes.js';
import EmployeSidebar from './components/EmployeSidebar.js';
import EmployeDemandes from './components/EmployeDemandes.js';
import Parametres from './components/Parametres.js';
import ResetPassword from './components/ResetPassword.js'; // Import du composant ResetPassword
import ResetPasswordAdmin from './components/ResetPasswordAdmin.js';
import ResetPasswordEmploye from './components/ResetPasswordEmploye.js';
import "./components/Style/Global.css"

// Import des styles globaux
import "./App.css";
import "./components/Employe.css";

function Layout() {
  const location = useLocation();

  const isAdmin = location.pathname.startsWith('/admin');
  const isEmploye = location.pathname.startsWith('/employe');
  const showRespSidebar = [
    '/responsable', 
    '/produits', 
    '/utilisateurs', 
    '/fournisseurs', 
    '/reset-password',
    '/parametres'
  ].some(path => location.pathname.startsWith(path));

  const sidebar = isAdmin
    ? <AdminSidebar />
    : isEmploye
      ? <EmployeSidebar />
      : (showRespSidebar && <Sidebar />);

  return (
    <div className="app-container">
      {sidebar}
      <div className="main-content">
        <Routes>
          {/* Redirection par défaut */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Routes publiques */}
          <Route path="/login" element={<LoginPage />} />

          {/* Routes Responsable */}
          <Route path="/responsable" element={<Responsable />} />
          <Route path="/produits" element={<Produits />} />
          <Route path="/utilisateurs" element={<Utilisateurs />} />
          <Route path="/fournisseurs" element={<Fournisseurs />} />
          <Route path="/reset-password" element={<ResetPassword />} /> {/* Correction du chemin */}
          <Route path="/parametres" element={<Parametres />} />

          {/* Routes Admin */}
          <Route path="/admin/demandes" element={<AdminDemandes />} />
          <Route path="/admin/parametres" element={<ResetPasswordAdmin />} />

          {/* Routes Employé */}
          <Route path="/employe/demandes" element={<EmployeDemandes />} />
          <Route path="/employe/parametres" element={<ResetPasswordEmploye />} />

          {/* Fallback route */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}