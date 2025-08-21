import React, { useState } from "react";
import "../App.css"; // conserve ton CSS global si besoin

// --- Rôles disponibles ---
const roles = [
  { id: 1, name: "admin" },
  { id: 2, name: "employe" },
];

// --- Données initiales ---
const usersInit = [
  {
    id: "1",
    username: "sara.elamrani",
    nom: "El Amrani",
    prenom: "Sara",
    roleId: "employe",
    dob: "1998-03-14",
    email: "sara@exemple.com",
    agenceId: "AG-01",
  },
  {
    id: "2",
    username: "yassine.kadiri",
    nom: "Kadiri",
    prenom: "Yassine",
    roleId: "admin",
    dob: "1993-11-02",
    email: "yassine@exemple.com",
    agenceId: "AG-02",
  },
  {
    id: "3",
    username: "lina.bennani",
    nom: "Bennani",
    prenom: "Lina",
    roleId: "employe",
    dob: "2000-06-25",
    email: "lina@exemple.com",
    agenceId: "AG-01",
  },
];

// --- Utilitaires ---
function formatDate(d) {
  const x = new Date(d);
  return isNaN(x) ? "" : x.toLocaleDateString("fr-FR");
}

function generateUsername(prenom = "", nom = "", id = "") {
  const p = (prenom || "").toLowerCase().replace(/\s+/g, ".");
  const n = (nom || "").toLowerCase().replace(/\s+/g, ".");
  const base = p && n ? `${p}.${n}` : `user${id}`;
  let candidate = base;
  let i = 1;
  while (usersCache.some((u) => u.username === candidate)) {
    candidate = `${base}${i}`;
    i++;
  }
  return candidate;
}

// petit cache local pour la génération d'username
let usersCache = usersInit.slice();

export default function Utilisateurs() {
  const [users, setUsers] = useState(usersInit);
  usersCache = users; // maintenir le cache à jour

  const [modalType, setModalType] = useState(null); // "add" | "edit" | "delete" | null
  const [activeUserId, setActiveUserId] = useState(null);
  const [formData, setFormData] = useState({
    id: "",
    username: "",
    nom: "",
    prenom: "",
    roleId: "",
    dob: "",
    email: "",
    agenceId: "",
  });

  // --- Ouverture modales ---
  const ouvrirAjout = () => {
    setModalType("add");
    setActiveUserId(null);
    setFormData({
      id: "",
      username: "",
      nom: "",
      prenom: "",
      roleId: "",
      dob: "",
      email: "",
      agenceId: "",
    });
  };

  const ouvrirModification = (user) => {
    setModalType("edit");
    setActiveUserId(user.id);
    setFormData({ ...user });
  };

  const ouvrirSuppression = (user) => {
    setModalType("delete");
    setActiveUserId(user.id);
  };

  const closeModal = () => {
    setModalType(null);
    setActiveUserId(null);
  };

  // --- Gestion champs ---
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // conversion role name -> roleId (datalist) - here we keep free text but datalist helps
  // simple password generator (used when creating a user)
  const generatePassword = (len = 10) => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%";
    let pw = "";
    for (let i = 0; i < len; i++) {
      pw += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return pw;
  };

  // --- Validation unicité ID ---
  const idExisteDeja = (id) => users.some((u) => String(u.id) === String(id));

  // --- Submit ---
  const handleSubmit = (e) => {
    e?.preventDefault?.();

    if (modalType === "add") {
      if (!formData.nom.trim() || !formData.prenom.trim() || !formData.email.trim() || !formData.roleId) {
        alert("Veuillez remplir au minimum : Nom, Prénom, Email et Rôle.");
        return;
      }

      // Déterminer l'ID
      let newId;
      if (!String(formData.id || "").trim()) {
        newId = users.length ? String(users.length + 1) : "1";
      } else {
        if (idExisteDeja(formData.id)) {
          alert("Cet ID existe déjà. Veuillez en choisir un autre ou laisser vide pour auto-générer.");
          return;
        }
        newId = formData.id;
      }

      const username =
        formData.username?.trim() || generateUsername(formData.prenom, formData.nom, newId);

      const motDePasse = generatePassword(10);

      const nouveau = {
        id: newId,
        username,
        nom: formData.nom.trim(),
        prenom: formData.prenom.trim(),
        roleId: formData.roleId.trim(),
        dob: formData.dob || "",
        email: formData.email.trim(),
        agenceId: formData.agenceId.trim(),
        password: motDePasse,
      };

      setUsers((prev) => [...prev, nouveau]);
      setActiveUserId(newId);
      setModalType(null);

      alert(`Utilisateur ajouté avec succès.\nMot de passe : ${motDePasse}`);
    } else if (modalType === "edit" && activeUserId != null) {
      setUsers((prev) =>
        prev.map((u) =>
          String(u.id) === String(activeUserId)
            ? { ...u, ...formData }
            : u
        )
      );
      setModalType(null);
      setActiveUserId(null);
    }
  };

  const confirmerSuppression = () => {
    if (activeUserId == null) return;
    setUsers((prev) => prev.filter((u) => String(u.id) !== String(activeUserId)));
    setActiveUserId(null);
    setModalType(null);
  };

  return (
    <div className="main-content" style={{ padding: "1rem" }}>
      {/* Styles - mêmes couleurs / design que dans le composant Produits */}
      <style>{`
        :root{
          --primary-500: #2f80ed;
          --primary-600: #2565c8;
          --muted: #7f8c8d;
          --bg: #f5f7fb;
          --card: #ffffff;
          --success: #2ecc71;
          --danger: #e74c3c;
        }

        body { background: var(--bg); font-family: "Inter", "Segoe UI", Roboto, sans-serif; color: #2b3742; }

        h2 { color: #1f2d3d; margin: 0 0 .5rem 0; font-weight: 700; }
        .btn { border-radius: 10px; padding: 8px 12px; font-weight: 600; border: none; cursor: pointer; }
        .btn-primary {
          background: linear-gradient(90deg, var(--primary-500), var(--primary-600));
          color: white; box-shadow: 0 6px 18px rgba(47,128,237,0.16);
        }
        .btn-primary:hover { transform: translateY(-2px); }
        .btn-warning { background: #f39c12; color: white; }
        .btn-danger { background: var(--danger); color: white; }
        .btn-secondary { background: #f3f4f6; color: #111827; border: 1px solid #e5e8eb; }

        .card { background: transparent; border: none; }
        .card-body { padding: 0; }

        .table {
          width: 100%;
          border-collapse: collapse;
          background: var(--card);
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 8px 28px rgba(18,38,63,0.06);
          margin-bottom: 1rem;
        }
        .table thead {
          background: linear-gradient(90deg, var(--primary-500), var(--primary-600));
          color: white;
        }
        .table th, .table td {
          padding: 12px 14px;
          text-align: left;
          vertical-align: middle;
          font-size: 0.95rem;
          border-bottom: 1px solid rgba(16,24,32,0.04);
        }
        .table tbody tr { transition: background .12s ease, transform .12s ease; }
        .table tbody tr:hover { background: linear-gradient(90deg, rgba(47,128,237,0.03), rgba(255,255,255,0.0)); transform: translateY(-2px); }
        .text-center { text-align: center; }
        .muted { color: var(--muted); }

        .overlay {
          position: fixed; inset: 0;
          background: linear-gradient(180deg, rgba(12,18,28,0.45), rgba(12,18,28,0.55));
          display: flex; align-items: center; justify-content: center; z-index: 2000;
          padding: 1rem;
        }
        .dialog {
          width: 100%; max-width: 720px; background: var(--card); border-radius: 12px; padding: 16px; box-shadow: 0 20px 60px rgba(10,20,40,0.35);
        }
        .dialog-title { margin: 0 0 12px 0; color: #1f2d3d; }

        .dialog-body .form-group { margin-bottom: .75rem; }
        .dialog-body .form-group label { display:block; font-weight:600; margin-bottom:.35rem; }
        .dialog-body .form-control {
          width:100%;
          padding:.5rem .6rem;
          border:1px solid #e5ecf2;
          border-radius:8px;
          box-sizing: border-box;
        }
        .form-grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(200px,1fr)); gap: 12px; }

        .dialog-actions { display:flex; gap:.5rem; justify-content:flex-end; margin-top: 12px; }

        @media (max-width: 640px) {
          .dialog { max-width: 96%; }
          .form-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <h2>Utilisateurs</h2>

      <div style={{ marginBottom: "1rem", textAlign: "right" }}>
        <button className="btn btn-primary" onClick={ouvrirAjout}>
          + Ajouter
        </button>
      </div>

      <div className="card" style={{ marginLeft: "-230px" }}>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Id</th>
                  <th>Username</th>
                  <th>Nom</th>
                  <th>Prénom</th>
                  <th>Rôle</th>
                  <th>Date de naissance</th>
                  <th>Email</th>
                  <th>Agence</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td>{u.id}</td>
                    <td>{u.username}</td>
                    <td>{u.nom}</td>
                    <td>{u.prenom}</td>
                    <td style={{ textTransform: "capitalize" }}>{u.roleId}</td>
                    <td>{formatDate(u.dob)}</td>
                    <td>{u.email}</td>
                    <td>{u.agenceId}</td>
                    <td>
                      <button
                        className="btn btn-warning btn-sm"
                        onClick={() => ouvrirModification(u)}
                        style={{ marginRight: ".4rem" }}
                      >
                        Modifier
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => ouvrirSuppression(u)}>
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}

                {!users.length && (
                  <tr>
                    <td colSpan="9" className="text-center">
                      Aucun utilisateur
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* MODAL Add / Edit */}
      {modalType && (modalType === "add" || modalType === "edit") && (
        <div className="overlay">
          <div className="dialog" role="dialog" aria-modal="true">
            <h3 className="dialog-title">
              {modalType === "add" ? "Ajouter un utilisateur" : "Modifier l'utilisateur"}
            </h3>

            <form onSubmit={handleSubmit} className="dialog-body">
              <div className="form-grid">
                <div className="form-group">
                  <label>Id</label>
                  <input
                    name="id"
                    value={formData.id}
                    onChange={handleChange}
                    placeholder={modalType === "add" ? "Laisser vide pour auto" : ""}
                    className="form-control"
                    readOnly={modalType === "edit"}
                  />
                </div>

                <div className="form-group">
                  <label>Username</label>
                  <input
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="ex: prenom.nom (optionnel)"
                  />
                </div>

                <div className="form-group">
                  <label>Nom</label>
                  <input name="nom" value={formData.nom} onChange={handleChange} required className="form-control" />
                </div>

                <div className="form-group">
                  <label>Prénom</label>
                  <input name="prenom" value={formData.prenom} onChange={handleChange} required className="form-control" />
                </div>

                <div className="form-group">
                  <label>Rôle</label>
                  <select
                    name="roleId"
                    value={formData.roleId}
                    onChange={handleChange}
                    className="form-control"
                    required
                  >
                    <option value="">Sélectionner un rôle</option>
                    {roles.map((r) => (
                      <option key={r.id} value={r.name}>
                        {r.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Date de naissance</label>
                  <input type="date" name="dob" value={formData.dob} onChange={handleChange} className="form-control" />
                </div>

                <div className="form-group">
                  <label>Email</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required className="form-control" />
                </div>

                <div className="form-group">
                  <label>Agence</label>
                  <input name="agenceId" value={formData.agenceId} onChange={handleChange} required className="form-control" />
                </div>
              </div>

              <div className="dialog-actions">
                <button type="submit" className="btn btn-primary">
                  {modalType === "add" ? "Ajouter" : "Enregistrer"}
                </button>
                <button type="button" className="btn btn-secondary" onClick={closeModal}>
                  Annuler
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL suppression */}
      {modalType === "delete" && activeUserId != null && (
        <div className="overlay">
          <div className="dialog" role="dialog" aria-modal="true">
            <h3 className="dialog-title">Confirmer la suppression</h3>
            <p>Voulez-vous vraiment supprimer cet utilisateur ?</p>
            <div style={{ marginTop: ".5rem" }}>
              <button className="btn btn-danger" onClick={confirmerSuppression} style={{ marginRight: ".5rem" }}>
                Confirmer la suppression
              </button>
              <button className="btn btn-secondary" onClick={closeModal}>
                Annuler
              </button>
            </div>

            <div style={{ marginTop: "1rem" }}>
              <strong>Détails :</strong>
              <div className="table-responsive" style={{ marginTop: ".5rem" }}>
                <table className="table table-bordered">
                  <thead>
                    <tr>
                      <th>Id</th>
                      <th>Username</th>
                      <th>Nom</th>
                      <th>Prénom</th>
                      <th>Rôle</th>
                      <th>Agence</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users
                      .filter((u) => String(u.id) === String(activeUserId))
                      .map((u) => (
                        <tr key={u.id}>
                          <td>{u.id}</td>
                          <td>{u.username}</td>
                          <td>{u.nom}</td>
                          <td>{u.prenom}</td>
                          <td>{u.roleId}</td>
                          <td>{u.agenceId}</td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}