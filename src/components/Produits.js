import React, { useState, useEffect } from 'react';

const initialProduits = [
  {
    id: 1,
    nom: 'Stylo',
    description: 'Stylo bille noir',
    type: 'Papeterie',
    dateAchat: '2025-06-01',
    stock: 65,
    prix: '2dh',
    fournisseur: 'Alami'
  },
  // ... autres produits sans la propriété 'quantite'
];

// Liste des types prédéfinis
const typesProduits = [
  'Papeterie',
  'Rangement',
  'Bureau',
  'Informatique',
  'Fournitures'
];

function Produits() {
  const [produits, setProduits] = useState(initialProduits);
  const [fournisseurs, setFournisseurs] = useState(() => {
    const setNames = new Set(initialProduits.map(p => p.fournisseur).filter(Boolean));
    return Array.from(setNames);
  });
  const [showForm, setShowForm] = useState(false);
  const [formMode, setFormMode] = useState('ajouter');
  const [currentProduit, setCurrentProduit] = useState({
    id: null,
    nom: '',
    description: '',
    type: '',
    dateAchat: '',
    stock: '',
    prix: '',
    fournisseur: '',
  });
  const [fournisseurAutre, setFournisseurAutre] = useState('');
  const [showTypeDropdown, setShowTypeDropdown] = useState(false);

  const handleAjouterClick = () => {
    setFormMode('ajouter');
    setCurrentProduit({
      id: null,
      nom: '',
      description: '',
      type: '',
      dateAchat: '',
      stock: '',
      prix: '',
      fournisseur: '',
    });
    setShowForm(true);
  };

  const handleModifierClick = (produit) => {
    setFormMode('modifier');
    setCurrentProduit({
      ...produit,
      stock: produit.stock ?? 0
    });
    setShowForm(true);
  };

  const handleSupprimerClick = (id) => {
    if (window.confirm('Voulez-vous vraiment supprimer ce produit ?')) {
      setProduits(prev => prev.filter(p => p.id !== id));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentProduit(prev => ({ ...prev, [name]: value }));
  };

  const handleTypeSelect = (type) => {
    setCurrentProduit(prev => ({ ...prev, type }));
    setShowTypeDropdown(false);
  };

  useEffect(() => {
    if (currentProduit.fournisseur && currentProduit.fournisseur !== 'Autre') {
      setFournisseurAutre('');
    }
  }, [currentProduit.fournisseur]);

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const fournisseurFinal =
      currentProduit.fournisseur === 'Autre'
        ? fournisseurAutre.trim()
        : currentProduit.fournisseur;

    if (formMode === 'ajouter') {
      const newId = produits.length ? Math.max(...produits.map(p => p.id)) + 1 : 1;
      const newProduit = {
        id: newId,
        nom: currentProduit.nom,
        description: currentProduit.description,
        type: currentProduit.type,
        dateAchat: currentProduit.dateAchat || new Date().toISOString().slice(0, 10),
        stock: Number(currentProduit.stock || 0),
        prix: currentProduit.prix,
        fournisseur: fournisseurFinal || ''
      };

      if (fournisseurFinal && !fournisseurs.includes(fournisseurFinal)) {
        setFournisseurs(prev => [...prev, fournisseurFinal]);
      }

      setProduits(prev => [...prev, newProduit]);

    } else if (formMode === 'modifier') {
      const updated = {
        ...currentProduit,
        stock: Number(currentProduit.stock || 0),
        fournisseur: fournisseurFinal || ''
      };

      if (fournisseurFinal && !fournisseurs.includes(fournisseurFinal)) {
        setFournisseurs(prev => [...prev, fournisseurFinal]);
      }

      setProduits(prev => prev.map(p => (p.id === updated.id ? updated : p)));
    }

    setShowForm(false);
    setCurrentProduit({
      id: null,
      nom: '',
      description: '',
      type: '',
      dateAchat: '',
      stock: '',
      prix: '',
      fournisseur: '',
    });
    setFournisseurAutre('');
  };

  const handleCancel = () => {
    setShowForm(false);
    setCurrentProduit({
      id: null,
      nom: '',
      description: '',
      type: '',
      dateAchat: '',
      stock: '',
      prix: '',
      fournisseur: '',
    });
    setFournisseurAutre('');
  };

  return (
    <div style={{ padding: '1rem' }}>

      {/* ======= Styles couleurs / design appliqués ======= */}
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
        .btn-success { background: var(--success); color: white; }
        .btn-danger { background: var(--danger); color: white; }
        .btn-warning { background: #f39c12; color: white; }
        .btn-secondary { background: #f3f4f6; color: #111827; border: 1px solid #e5e8eb; }

        /* Form standard */
        .form-group { margin-bottom: .9rem; }
        .form-group label { display:block; font-weight:600; margin-bottom:.35rem; color: #2b3742; }
        .form-control {
          width:100%;
          padding:.5rem .6rem;
          border:1px solid #e5ecf2;
          border-radius:8px;
          box-sizing: border-box;
          font-size: .95rem;
        }

        /* Table */
        .table {
          width: 100%;
          border-collapse: collapse;
          background: var(--card);
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 8px 28px rgba(18,38,63,0.06);
          margin-bottom: 1rem;
        }
        .table thead {
          background: linear-gradient(90deg, var(--primary-500), var(--primary-600));
          color: white;
        }
        .table th, .table td {
          padding: 10px 12px;
          text-align: left;
          font-size: .95rem;
          border-bottom: 1px solid rgba(16,24,32,0.04);
        }
        .table tbody tr:hover {
          background: linear-gradient(90deg, rgba(47,128,237,0.03), rgba(255,255,255,0));
          transform: translateY(-1px);
        }

        /* Small helpers */
        .text-center { text-align: center; }
        .muted { color: var(--muted); }

        /* Dropdown menu (type select) */
        .dropdown-menu {
          background: white;
          border: 1px solid #e5ecf2;
          border-radius: 8px;
          box-shadow: 0 8px 20px rgba(18,38,63,0.06);
        }
        .dropdown-item {
          display: block;
          width: 100%;
          padding: 8px 12px;
          background: none;
          border: none;
          text-align: left;
          cursor: pointer;
        }
        .dropdown-item:hover { background: #f1f6ff; }

        /* Responsive small screens */
        @media (max-width: 680px) {
          .table thead { display: none; }
          .table tbody tr { display: grid; grid-template-columns: 1fr; gap: 8px; padding: 10px; border-bottom: 1px solid rgba(16,24,32,0.04); }
          .table tbody td { padding: 6px 0; }
        }
      `}</style>
      {/* ======= End styles ======= */}

      <h2>Liste des Produits</h2>

      <div style={{ marginBottom: '1rem' }}>
        <button onClick={handleAjouterClick} className="btn btn-primary">+ Ajouter produit</button>
      </div>

      {showForm && (
        <form onSubmit={handleFormSubmit} style={{ marginBottom: '1rem', border: '1px solid rgba(0,0,0,0.05)', padding: '1rem', borderRadius: '8px', backgroundColor: 'var(--card)' }}>
          <h4 style={{ marginTop: 0 }}>{formMode === 'ajouter' ? 'Ajouter un produit' : 'Modifier le produit'}</h4>

          <div className="form-group">
            <label>Nom</label>
            <input
              type="text"
              name="nom"
              value={currentProduit.nom}
              onChange={handleInputChange}
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <input
              type="text"
              name="description"
              value={currentProduit.description}
              onChange={handleInputChange}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label>Type</label>
            <div className="dropdown" style={{ position: 'relative' }}>
              <input
                type="text"
                name="type"
                value={currentProduit.type}
                onChange={handleInputChange}
                className="form-control"
                onClick={() => setShowTypeDropdown(!showTypeDropdown)}
                required
              />
              {showTypeDropdown && (
                <div className="dropdown-menu show" style={{
                  position: 'absolute',
                  width: '100%',
                  zIndex: 1000,
                  maxHeight: '200px',
                  overflowY: 'auto'
                }}>
                  {typesProduits.map((type, index) => (
                    <button
                      key={index}
                      type="button"
                      className="dropdown-item"
                      onClick={() => handleTypeSelect(type)}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="form-group">
            <label>Date achat</label>
            <input
              type="date"
              name="dateAchat"
              value={currentProduit.dateAchat}
              onChange={handleInputChange}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label>Prix unitaire</label>
            <input
              type="text"
              name="prix"
              value={currentProduit.prix}
              onChange={handleInputChange}
              className="form-control"
              required
            />
          </div>

          <div className="form-group">
            <label>Stock</label>
            <input
              type="number"
              name="stock"
              value={currentProduit.stock}
              onChange={handleInputChange}
              className="form-control"
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label>Fournisseur</label>
            <select
              name="fournisseur"
              value={currentProduit.fournisseur || ''}
              onChange={handleInputChange}
              className="form-control"
              required
            >
              <option value="" disabled>Choisir un fournisseur...</option>
              {fournisseurs.map((f, i) => (
                <option key={i} value={f}>{f}</option>
              ))}
              <option value="Autre">Autre...</option>
            </select>

            {currentProduit.fournisseur === 'Autre' && (
              <div style={{ marginTop: '0.5rem' }}>
                <input
                  type="text"
                  placeholder="Nom du nouveau fournisseur"
                  value={fournisseurAutre}
                  onChange={(e) => setFournisseurAutre(e.target.value)}
                  className="form-control"
                  required
                />
              </div>
            )}
          </div>

          <div style={{ marginTop: '.75rem' }}>
            <button type="submit" className="btn btn-success" style={{ marginRight: '.5rem' }}>
              {formMode === 'ajouter' ? 'Enregistrer' : 'Enregistrer les modifications'}
            </button>
            <button type="button" onClick={handleCancel} className="btn btn-secondary">Annuler</button>
          </div>
        </form>
      )}

      {/* Tableau des produits */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Produit</th>
            <th>Description</th>
            <th>Type</th>
            <th>Date achat</th>
            <th>Stock</th>
            <th>Prix</th>
            <th>Fournisseur</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {produits.map(p => (
            <tr key={p.id}>
              <td>{p.nom}</td>
              <td>{p.description}</td>
              <td>{p.type}</td>
              <td>{p.dateAchat}</td>
              <td>{p.stock}</td>
              <td>{p.prix}</td>
              <td>{p.fournisseur}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm"
                  onClick={() => handleModifierClick(p)}
                  style={{ marginRight: '0.5rem' }}
                >
                  Modifier
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleSupprimerClick(p.id)}
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
          {!produits.length && (
            <tr>
              <td colSpan="8" className="text-center muted">Aucun produit</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Produits;
