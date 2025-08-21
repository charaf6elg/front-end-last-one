import React, { useState } from "react";
import "./Style/Global.css"; // Assurez-vous que ce chemin est correct

const ResetPassword = () => {
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [passwordStrength, setPasswordStrength] = useState("");
  const [passwordMatch, setPasswordMatch] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    // Vérifier la force du mot de passe en temps réel
    if (name === "newPassword") {
      checkPasswordStrength(value);
    }

    // Vérifier la correspondance des mots de passe en temps réel
    if (name === "confirmPassword" || name === "newPassword") {
      checkPasswordMatch();
    }
  };

  const checkPasswordStrength = (password) => {
    if (password.length === 0) {
      setPasswordStrength("");
      return;
    }

    let strength = "";
    let strengthClass = "";

    if (password.length < 8) {
      strength = "Faible";
      strengthClass = "strength-weak";
    } else if (password.length < 12 || !/[A-Z]/.test(password) || !/[0-9]/.test(password) || !/[^A-Za-z0-9]/.test(password)) {
      strength = "Moyen";
      strengthClass = "strength-medium";
    } else {
      strength = "Fort";
      strengthClass = "strength-strong";
    }

    setPasswordStrength(`Force du mot de passe: ${strength}`);
  };

  const checkPasswordMatch = () => {
    if (formData.confirmPassword === "") {
      setPasswordMatch("");
      return;
    }

    if (formData.confirmPassword === formData.newPassword) {
      setPasswordMatch("Les mots de passe correspondent");
    } else {
      setPasswordMatch("Les mots de passe ne correspondent pas");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation finale avant soumission
    if (formData.newPassword !== formData.confirmPassword) {
      alert("Les mots de passe ne correspondent pas");
      return;
    }

    // Vérification de la force du mot de passe
    if (formData.newPassword.length < 8 || 
        !/[A-Z]/.test(formData.newPassword) || 
        !/[0-9]/.test(formData.newPassword) || 
        !/[^A-Za-z0-9]/.test(formData.newPassword)) {
      alert("Le mot de passe ne respecte pas les exigences de sécurité");
      return;
    }

    // Ici, vous ajouterez la logique pour envoyer les données au serveur
    alert("Mot de passe mis à jour avec succès!");
    
    // Réinitialiser le formulaire
    setFormData({
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    });
    setPasswordStrength("");
    setPasswordMatch("");
  };

  return (
    <div className="password-container">
      <div className="password-header">
        <h2><i className="fas fa-lock"></i> Changer le mot de passe</h2>
        <p>Employe - Espace sécurisé</p>
      </div>
      
      <div className="password-body">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="currentPassword">Mot de passe actuel</label>
            <div className="input-with-icon">
              <i className="fas fa-key"></i>
              <input 
                type="password" 
                id="currentPassword" 
                name="currentPassword"
                placeholder="Entrez votre mot de passe actuel" 
                value={formData.currentPassword}
                onChange={handleInputChange}
                required 
              />
            </div>
          </div>
          
          <div className="form-group">
            <label htmlFor="newPassword">Nouveau mot de passe</label>
            <div className="input-with-icon">
              <i className="fas fa-lock"></i>
              <input 
                type="password" 
                id="newPassword" 
                name="newPassword"
                placeholder="Entrez votre nouveau mot de passe" 
                value={formData.newPassword}
                onChange={handleInputChange}
                required 
              />
            </div>
            <div className="password-strength">{passwordStrength}</div>
          </div>
          
          <div className="form-group">
            <label htmlFor="confirmPassword">Confirmer le nouveau mot de passe</label>
            <div className="input-with-icon">
              <i className="fas fa-lock"></i>
              <input 
                type="password" 
                id="confirmPassword" 
                name="confirmPassword"
                placeholder="Confirmez votre nouveau mot de passe" 
                value={formData.confirmPassword}
                onChange={handleInputChange}
                required 
              />
            </div>
            <div className="password-strength">{passwordMatch}</div>
          </div>
          
          <button type="submit" className="btn-update">
            <i className="fas fa-sync-alt"></i> Mettre à jour le mot de passe
          </button>
        </form>
        
      
      </div>
    </div>
  );
};

export default ResetPassword;