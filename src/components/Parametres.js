// src/components/Parametres.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Parametres.css'; // Fichier CSS spécifique si nécessaire

function Parametres() {
  const navigate = useNavigate();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordStrength, setPasswordStrength] = useState('');
  const [passwordMatch, setPasswordMatch] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const checkPasswordStrength = (password) => {
    if (password.length === 0) {
      setPasswordStrength("");
      return false;
    }

    let strength = "";
    let isValid = true;

    if (password.length < 8) {
      strength = "Faible - Le mot de passe doit contenir au moins 8 caractères";
      isValid = false;
    } else if (password.length < 12 || !/[A-Z]/.test(password) || !/[0-9]/.test(password) || !/[^A-Za-z0-9]/.test(password)) {
      strength = "Moyen - Utilisez des majuscules, chiffres et caractères spéciaux";
    } else {
      strength = "Fort - Mot de passe sécurisé";
    }

    setPasswordStrength(strength);
    return isValid;
  };

  const checkPasswordMatch = () => {
    if (confirmPassword === "") {
      setPasswordMatch("");
      return false;
    }

    if (confirmPassword === newPassword) {
      setPasswordMatch("Les mots de passe correspondent");
      return true;
    } else {
      setPasswordMatch("Les mots de passe ne correspondent pas");
      return false;
    }
  };

  const handleInputChange = (e, field) => {
    const value = e.target.value;
    
    if (field === 'current') {
      setCurrentPassword(value);
    } else if (field === 'new') {
      setNewPassword(value);
      checkPasswordStrength(value);
    } else if (field === 'confirm') {
      setConfirmPassword(value);
    }
    
    // Vérifier la correspondance si les deux champs sont remplis
    if (newPassword && confirmPassword) {
      checkPasswordMatch();
    }
  };

  const togglePasswordVisibility = (field) => {
    switch (field) {
      case 'current':
        setShowCurrentPassword(!showCurrentPassword);
        break;
      case 'new':
        setShowNewPassword(!showNewPassword);
        break;
      case 'confirm':
        setShowConfirmPassword(!showConfirmPassword);
        break;
      default:
        break;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation finale
    const isStrongPassword = checkPasswordStrength(newPassword);
    const isMatching = checkPasswordMatch();
    
    if (!isStrongPassword) {
      alert("Le mot de passe ne respecte pas les exigences de sécurité");
      return;
    }
    
    if (!isMatching) {
      alert("Les mots de passe ne correspondent pas");
      return;
    }
    
    // Logique pour changer le mot de passe
    console.log('Mot de passe changé avec succès');
    alert('Mot de passe mis à jour avec succès!');
    
    // Réinitialiser le formulaire
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setPasswordStrength('');
    setPasswordMatch('');
  };

  return (
    <div className="parametres-container">
      <h1 className="page-title">⚙️ Paramètres</h1>
      
      <div className="settings-card password-card">
        <h2><i className="fas fa-lock"></i> Changer le mot de passe</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Mot de passe actuel</label>
            <div className="input-with-icon">
              <i className="fas fa-key"></i>
              <input
                type={showCurrentPassword ? "text" : "password"}
                value={currentPassword}
                onChange={(e) => handleInputChange(e, 'current')}
                placeholder="Entrez votre mot de passe actuel"
                required
              />
              <span 
                className="toggle-password" 
                onClick={() => togglePasswordVisibility('current')}
              >
                <i className={`fas ${showCurrentPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
              </span>
            </div>
          </div>
          
          <div className="form-group">
            <label>Nouveau mot de passe</label>
            <div className="input-with-icon">
              <i className="fas fa-lock"></i>
              <input
                type={showNewPassword ? "text" : "password"}
                value={newPassword}
                onChange={(e) => handleInputChange(e, 'new')}
                placeholder="Entrez votre nouveau mot de passe"
                required
              />
              <span 
                className="toggle-password" 
                onClick={() => togglePasswordVisibility('new')}
              >
                <i className={`fas ${showNewPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
              </span>
            </div>
            <div className="password-strength">{passwordStrength}</div>
          </div>
          
          <div className="form-group">
            <label>Confirmer le nouveau mot de passe</label>
            <div className="input-with-icon">
              <i className="fas fa-lock"></i>
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => handleInputChange(e, 'confirm')}
                placeholder="Confirmez votre nouveau mot de passe"
                required
              />
              <span 
                className="toggle-password" 
                onClick={() => togglePasswordVisibility('confirm')}
              >
                <i className={`fas ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
              </span>
            </div>
            <div className="password-match">{passwordMatch}</div>
          </div>
          
          <button type="submit" className="save-button">
            <i className="fas fa-sync-alt"></i> Mettre à jour le mot de passe
          </button>
        </form>

        <div className="requirements">
          <p><strong>Exigences de sécurité :</strong></p>
          <ul>
            <li>Au moins 8 caractères</li>
            <li>Au moins une lettre majuscule</li>
            <li>Au moins un chiffre</li>
            <li>Au moins un caractère spécial</li>
          </ul>
        </div>
      </div>
      
      <div className="settings-card">
        <h2><i className="fas fa-sliders-h"></i> Préférences</h2>
        <div className="form-group">
          <label>Langue</label>
          <select className="form-control">
            <option>Français</option>
            <option>Anglais</option>
            <option>Arabe</option>
          </select>
        </div>
        
        <div className="form-group">
          <label>Notifications</label>
          <div className="checkbox-group">
            <label>
              <input type="checkbox" defaultChecked /> Notifications par email
            </label>
          </div>
          <div className="checkbox-group">
            <label>
              <input type="checkbox" defaultChecked /> Notifications push
            </label>
          </div>
        </div>
        
        <button className="save-button">
          <i className="fas fa-save"></i> Enregistrer les préférences
        </button>
      </div>
    </div>
  );
}

export default Parametres;