import React, { useState, useMemo } from "react";
import '../App.css';
import Sidebar from "./Sidebar";
import "./Sidebar.css";

const currentUser = { id: 101, nom: "Charaf", email: "charaf@exemple.com" };

const demandesInitiales = [
  { id: 1, userId: 101, nom: "Charaf", demandeId: "AB12", produit: "Stylo", quantite: 12, date: "2025-07-01", statut: "En attente", justification: "", stock: 65 },
  { id: 2, userId: 101, nom: "Charaf", demandeId: "XY99", produit: "Classeur", quantite: 3, date: "2025-07-10", statut: "Refusée", justification: "Produit en rupture de stock", stock: 88 },
];

const produitsDisponibles = [
  { id: 1, nom: "Stylo", stock: 65 },
  { id: 2, nom: "Papier", stock: 90 },
  { id: 3, nom: "Classeurs", stock: 88 },
  { id: 4, nom: "Agrafeuses", stock: 36 }
];

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return isNaN(d) ? "" : d.toLocaleDateString("fr-FR");
}

export default function EmployeDemandes() {
  const [demandes, setDemandes] = useState(demandesInitiales);
  const [showCommande, setShowCommande] = useState(false);
  const [produitsSelectionnes, setProduitsSelectionnes] = useState([]);
  const [demandeAModifier, setDemandeAModifier] = useState(null);

  const mesDemandes = useMemo(() => demandes.filter(d => d.userId === currentUser.id), [demandes]);

  const ouvrirAjouter = () => {
    setDemandeAModifier(null);
    setProduitsSelectionnes([]);
    setShowCommande(true);
  };

  const ouvrirModifier = (demande) => {
    setDemandeAModifier(demande);
    const p = produitsDisponibles.find(x => x.nom === demande.produit);
    if (p) {
      setProduitsSelectionnes([{ ...p, quantite: demande.quantite }]);
    } else {
      setProduitsSelectionnes([{ id: Date.now(), nom: demande.produit, stock: demande.stock || 0, quantite: demande.quantite }]);
    }
    setShowCommande(true);
  };

  const toggleProduitSelection = (produit) => {
    setProduitsSelectionnes(prev => {
      const exists = prev.find(p => p.id === produit.id);
      if (exists) return prev.filter(p => p.id !== produit.id);
      return [...prev, { ...produit, quantite: 1 }];
    });
  };

  const setQuantiteProduit = (produitId, quantite) => {
    const q = Math.max(1, Math.min(quantite || 1, (produitsDisponibles.find(p => p.id === produitId)?.stock || Infinity)));
    setProduitsSelectionnes(prev => prev.map(p => p.id === produitId ? { ...p, quantite: q } : p));
  };

  const supprimerDemande = (id) => {
    if (!window.confirm("Voulez-vous vraiment annuler cette demande ?")) return;
    setDemandes(prev => prev.filter(d => d.id !== id));
  };

  const handleSave = () => {
    if (produitsSelectionnes.length === 0) return;
    const date = new Date().toISOString().split("T")[0];

    if (demandeAModifier) {
      const originalId = demandeAModifier.id;
      const first = produitsSelectionnes[0];

      setDemandes(prev => {
        const updated = prev.map(d => d.id === originalId ? {
          ...d,
          produit: first.nom,
          quantite: first.quantite,
          stock: first.stock,
          date
        } : d);

        const nextIdStart = Math.max(0, ...updated.map(d => d.id)) + 1;
        const extras = produitsSelectionnes.slice(1).map((prod, idx) => ({
          id: nextIdStart + idx,
          userId: currentUser.id,
          nom: currentUser.nom,
          demandeId: `CMD${Date.now().toString().slice(-6)}-${nextIdStart + idx}`,
          produit: prod.nom,
          quantite: prod.quantite,
          date,
          statut: "En attente",
          justification: "",
          stock: prod.stock
        }));

        return [...updated, ...extras];
      });
    } else {
      setDemandes(prev => {
        const nextIdStart = Math.max(0, ...prev.map(d => d.id)) + 1;
        const baseRef = Date.now().toString().slice(-6);
        const nouvelles = produitsSelectionnes.map((prod, idx) => ({
          id: nextIdStart + idx,
          userId: currentUser.id,
          nom: currentUser.nom,
          demandeId: `CMD${baseRef}-${idx + 1}`,
          produit: prod.nom,
          quantite: prod.quantite,
          date,
          statut: "En attente",
          justification: "",
          stock: prod.stock
        }));
        return [...prev, ...nouvelles];
      });
    }

    setProduitsSelectionnes([]);
    setDemandeAModifier(null);
    setShowCommande(false);
  };

  return (
    <div className="main-content" style={{ padding: "1rem" }}>
      {/* Styles embarqués (mêmes que dans AdminDemandes pour cohérence) */}
      <style>{`
        :root{
          --primary-500: #2f80ed;
          --primary-600: #2565c8;
          --muted: #7f8c8d;
          --bg: #f5f7fb;
          --card: #ffffff;
          --success: #2ecc71;
          --danger: #e74c3c;
          --warning: #f39c12;
          --glass: rgba(255,255,255,0.6);
        }

        /* Page basics */
        body { background: var(--bg); font-family: "Inter", "Segoe UI", Roboto, sans-serif; color: #2b3742; }
        h2 { color: #1f2d3d; margin: 0 0 .25rem 0; font-weight: 700; }
        p { color: var(--muted); margin: 0 0 .5rem 0; }

        /* Buttons */
        .btn { border-radius: 10px; padding: 8px 14px; font-weight: 600; letter-spacing: .2px; transition: transform .14s ease, box-shadow .14s ease; }
        .btn-primary {
          background: linear-gradient(90deg, var(--primary-500), var(--primary-600));
          color: white; border: none; box-shadow: 0 6px 18px rgba(47,128,237,0.18);
        }
        .btn-primary:hover { transform: translateY(-3px); box-shadow: 0 12px 30px rgba(47,128,237,0.2); }
        .btn-success { background: var(--success); color: white; border: none; }
        .btn-success:hover { transform: scale(1.03); }
        .btn-danger { background: var(--danger); color: white; border: none; }
        .btn-outline-secondary { background: transparent; border: 1px solid #d6dce1; color: #526574; }
        .btn-close { background: transparent; border: none; font-size: 1.15rem; color: white; cursor: pointer; }

        .btn-warning {
          background: linear-gradient(90deg,#f5a623,#f39c12);
          color: white;
          border: none;
          padding: 6px 10px;
          border-radius: 8px;
        }
        .btn-warning:hover { transform: translateY(-2px); }

        .btn-sm { padding: 4px 10px; border-radius: 6px; font-size: 0.85rem; }

        /* Card */
        .card { background: transparent; border: none; }
        .card-body { padding: 0; }

        /* Main table */
        table.table {
          width: 100%;
          border-collapse: collapse;
          background: var(--card);
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 8px 28px rgba(18,38,63,0.06);
          margin-bottom: 1rem;
        }
        table.table thead {
          background: linear-gradient(90deg, rgba(47,128,237,1), rgba(37,101,200,1));
          color: white;
        }
        table.table th, table.table td {
          padding: 12px 14px;
          text-align: left;
          vertical-align: middle;
          font-size: 0.95rem;
        }
        table.table tbody tr { transition: background .12s ease, transform .12s ease; border-bottom: 1px solid rgba(16,24,32,0.04); }
        table.table tbody tr:hover { background: linear-gradient(90deg, rgba(47,128,237,0.03), rgba(255,255,255,0.0)); transform: translateY(-2px); }
        .text-primary { color: #0b57c7 !important; font-weight: 700; }

        /* Header blue utility for explicit header usage */
        .table-header-blue {
          background: linear-gradient(90deg, #3498db, #2980b9);
          color: #fff;
          font-weight: 700;
        }

        /* Status colors */
        .text-success { color: var(--success) !important; font-weight: 700; }
        .text-danger { color: var(--danger) !important; font-weight: 700; }
        .text-warning { color: var(--warning) !important; font-weight: 700; }

        /* mode ajout mis en evidence */
        table.table.table-ajout {
          border: 2px solid rgba(47,128,237,0.12);
          box-shadow: 0 14px 44px rgba(47,128,237,0.06);
        }

        /* Modal */
        .modal-overlay {
          position: fixed; inset: 0;
          background: linear-gradient(180deg, rgba(12,18,28,0.45), rgba(12,18,28,0.55));
          display: flex; align-items: center; justify-content: center; z-index: 2000;
          padding: 1rem;
        }
        .modal-content {
          width: 100%; max-width: 760px;
          background: linear-gradient(180deg, rgba(255,255,255,1), rgba(250,252,255,1));
          border-radius: 14px; overflow: hidden;
          box-shadow: 0 20px 60px rgba(10,20,40,0.35);
          animation: modal-pop .22s ease;
        }
        @keyframes modal-pop { from { opacity: 0; transform: translateY(12px) scale(.995);} to { opacity: 1; transform: translateY(0) scale(1);} }

        .modal-header {
          padding: 14px 18px;
          display:flex; align-items:center; justify-content:space-between;
          background: linear-gradient(90deg, var(--primary-500), var(--primary-600));
          color: white;
        }
        .modal-body { padding: 16px 18px; }
        .modal-footer { padding: 12px 18px; display:flex; justify-content:flex-end; gap:.5rem; background: #fbfdff; border-top: 1px solid #eef3f9; }

        /* Product table in modal (card lines) */
        .table-produit-ajout {
          width: 100%;
          border-collapse: separate;
          border-spacing: 0 10px;
          font-size: 0.95rem;
        }
        .modal-content .table-produit-ajout thead th {
          padding: 10px 12px;
          background: transparent;
          color: #34495e;
          font-weight: 700;
        }
        .modal-content .table-produit-ajout tbody tr {
          background: var(--card);
          border-radius: 10px;
          box-shadow: 0 6px 18px rgba(18,38,63,0.04);
          transition: transform 140ms ease, box-shadow 140ms ease;
        }
        .modal-content .table-produit-ajout tbody tr td {
          padding: 10px 12px;
          border: none;
        }
        .modal-content .table-produit-ajout tbody tr:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(18,38,63,0.08);
        }
        .modal-content .table-produit-ajout tbody tr.selected {
          border: 1px solid rgba(47,128,237,0.12);
          background: linear-gradient(180deg,#eef6ff,#ffffff);
          box-shadow: 0 10px 28px rgba(47,128,237,0.06);
        }

        .modal-content .table-produit-ajout input[type="checkbox"] {
          width: 18px; height: 18px; accent-color: var(--primary-500);
        }
        .modal-content .table-produit-ajout input[type="number"] {
          border: 1px solid #e5ecf2; border-radius: 8px; padding: 6px 8px; width: 90px; box-sizing: border-box;
        }

        .modal-content .border.p-3 { border-radius: 8px; background: linear-gradient(180deg,#f8fbff,#ffffff); border: 1px solid #e9eef6; }

        @media (max-width: 640px) {
          .modal-content { max-width: 96%; }
          .modal-content .table-produit-ajout thead { display: none; }
          .modal-content .table-produit-ajout tbody tr { display: grid; grid-template-columns: 40px 1fr; gap: 8px; padding: 12px; }
          .modal-content .table-produit-ajout td:nth-child(2) { grid-column: 2; }
          .modal-content .table-produit-ajout td:nth-child(3) { grid-column: 2; opacity: .8; font-size: .92rem; }
          .modal-content .table-produit-ajout td:nth-child(4) { grid-column: 2; }
        }
      `}</style>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }}>
        <div>
          <h2>Mes demandes</h2>
          <p>Connecté en tant que <strong>{currentUser.nom}</strong> ({currentUser.email})</p>
        </div>
        <div>
          <button className="btn btn-primary" onClick={ouvrirAjouter}>+ Ajouter</button>
        </div>
      </div>

      {/* Tableau des demandes */}
      <div className="card" style={{ marginLeft: "-200px" }}>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>N° Demande</th>
                  <th>Produit</th>
                  <th>Quantité</th>
                  <th>Date</th>
                  <th>Statut</th>
                  <th>Justification</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {mesDemandes.length > 0 ? (
                  mesDemandes.map(d => (
                    <tr key={d.id}>
                      <td className="text-primary">{d.demandeId}</td>
                      <td>{d.produit}</td>
                      <td>{d.quantite}</td>
                      <td>{formatDate(d.date)}</td>
                      <td className={d.statut === "Acceptée" ? "text-success" : d.statut === "Refusée" ? "text-danger" : "text-warning"}>
                        {d.statut}
                      </td>
                      <td>{d.justification || "-"}</td>
                      <td>
                        <button className="btn btn-warning btn-sm" onClick={() => ouvrirModifier(d)} style={{ marginRight: 8 }}>Modifier</button>
                        <button className="btn btn-danger btn-sm" onClick={() => supprimerDemande(d.id)}>Supprimer</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center">Aucune demande enregistrée</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal d'ajout / modification */}
      {showCommande && (
        <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) { setShowCommande(false); setProduitsSelectionnes([]); setDemandeAModifier(null); } }}>
          <div className="modal-content" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
            <div className="modal-header">
              <h5 id="modalTitle" style={{ margin: 0 }}>{demandeAModifier ? "Modifier la demande" : "Ajouter une demande"}</h5>
              <button className="btn-close" onClick={() => { setShowCommande(false); setProduitsSelectionnes([]); setDemandeAModifier(null); }} aria-label="Fermer">✕</button>
            </div>

            <div className="modal-body">
              <div className="table-responsive">
                <table className="table table-produit-ajout">
                  <thead>
                    <tr>
                      <th style={{ width: 40 }}></th>
                      <th>Produit</th>
                      <th>Stock</th>
                      <th style={{ width: 120 }}>Quantité</th>
                    </tr>
                  </thead>
                  <tbody>
                    {produitsDisponibles.map(prod => {
                      const sel = produitsSelectionnes.find(p => p.id === prod.id);
                      return (
                        <tr key={prod.id} className={sel ? 'selected' : ''}>
                          <td>
                            <input
                              type="checkbox"
                              checked={!!sel}
                              onChange={() => toggleProduitSelection(prod)}
                            />
                          </td>
                          <td style={{ fontWeight: 600 }}>{prod.nom}</td>
                          <td style={{ color: prod.stock < 10 ? '#c0392b' : '#34495e' }}>{prod.stock}</td>
                          <td>
                            <input
                              type="number"
                              min="1"
                              max={prod.stock}
                              value={sel ? sel.quantite : 1}
                              onChange={(e) => setQuantiteProduit(prod.id, parseInt(e.target.value || 1))}
                              disabled={!sel}
                              className="form-control form-control-sm"
                              style={{ width: "90px" }}
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {produitsSelectionnes.length > 0 && (
                <div className="border p-3 mt-3 bg-light">
                  <h6 style={{ marginTop: 0 }}>Récapitulatif :</h6>
                  <ul style={{ margin: 0 }}>
                    {produitsSelectionnes.map(p => (
                      <li key={p.id}>{p.nom} — Quantité : {p.quantite}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="modal-footer">
              <button className="btn btn-outline-secondary" onClick={() => { setShowCommande(false); setProduitsSelectionnes([]); setDemandeAModifier(null); }}>
                Annuler
              </button>
              <button className="btn btn-primary" onClick={handleSave} disabled={produitsSelectionnes.length === 0}>
                {demandeAModifier ? "Enregistrer les modifications" : "Enregistrer"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}