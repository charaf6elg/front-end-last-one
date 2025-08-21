import React, { useState } from 'react';
import './Login.css';

// ⚠️ Change API_BASE si ton backend est sur un autre port/URL
const API_BASE = 'http://localhost:3000';

function LoginFinal() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleUsernameChange = (e) => {
    console.log('onChange username:', e.target.value);
    setUsername(e.target.value);
  };

  const handlePasswordChange = (e) => {
    console.log('onChange password:', e.target.value);
    setPassword(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.clear();
    console.log('SUBMIT values (avant envoi) :', { username, password });

    if (!username.trim() || !password) {
      alert('Veuillez renseigner username et password.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, mdp: password }),
      });

      console.log('Réponse HTTP:', res.status, res.statusText);
      const raw = await res.text();
      console.log('Raw response:', raw);

      if (!res.ok) {
        let message = `Erreur serveur (${res.status})`;
        try {
          const parsed = JSON.parse(raw);
          message = parsed?.message || JSON.stringify(parsed) || message;
        } catch {
          if (raw) message = raw;
        }
        throw new Error(message);
      }

      const data = JSON.parse(raw);
      console.log('JSON reçu:', data);

      if (!data?.token) {
        throw new Error('Token manquant dans la réponse du serveur.');
      }

      localStorage.setItem('token', data.token);
      const redirectURL = data.redirectURL || '/dashboard';
      window.location.href = redirectURL;
    } catch (err) {
      console.error('Erreur login:', err);
      alert(err.message || 'Erreur lors de la connexion');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page"style={{ marginLeft: "-300px" }}
>
     

      <div className="login-box">
        <img
          src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
          alt="User Icon"
          className="user-icon"
        />
        <h2>Welcome to your account !</h2>

        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="username" style={{ display: 'none' }}>Username</label>
          <input
            id="username"
            type="text"
            placeholder="Username"
            value={username}
            onChange={handleUsernameChange}
            required
            autoComplete="username"
          />

          <label htmlFor="password" style={{ display: 'none' }}>Password</label>
          <input
            id="password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={handlePasswordChange}
            required
            autoComplete="current-password"
          />

          <button type="submit" disabled={loading}>
            {loading ? 'Connexion…' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginFinal;
