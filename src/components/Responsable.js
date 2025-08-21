import React, { useState } from 'react';
import '../App.css'; // ou ./Style/Global.css

// Données initiales
const demandesInitiales = [
  { id: 1, nom: "Charaf", demandeId: "AB12", produit: "Stylo",    quantite: 12, date: "2025-07-01", statut: "en attente" },
  { id: 2, nom: "Sophie", demandeId: "CD34", produit: "Cahier",   quantite: 5,  date: "2025-06-15", statut: "accepté" },
  { id: 3, nom: "Jean",   demandeId: "EF56", produit: "Classeur", quantite: 8,  date: "2025-07-03", statut: "refusé" }
];

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return isNaN(d) ? "" : d.toLocaleDateString("fr-FR");
}

function StatutBadge({ statut }) {
  const s = (statut || 'en attente').toLowerCase();
  const base = {
    display: 'inline-block',
    padding: '4px 8px',
    borderRadius: 12,
    fontSize: 12,
    fontWeight: 600,
    textTransform: 'lowercase',
    border: '1px solid transparent'
  };
  const styles = {
    'en attente': { backgroundColor: '#FFF3CD', color: '#856404', borderColor: '#f1e1a6' },
    'accepté':    { backgroundColor: '#D4EDDA', color: '#155724', borderColor: '#b7e1c4' },
    'refusé':     { backgroundColor: '#F8D7DA', color: '#721C24', borderColor: '#e9b3b9' },
  };
  return <span style={{ ...base, ...(styles[s] || styles['en attente']) }}>{s}</span>;
}

export default function Responsable() {
  const [demandes, setDemandes] = useState(demandesInitiales);

  // Met à jour le statut d'une demande
  const traiterDemande = (id, action) => {
    setDemandes(prev =>
      prev.map(d =>
        d.id === id
          ? { ...d, statut: action === 'accept' ? 'accepté' : 'refusé' }
          : d
      )
    );
  };

  return (
    <div className="main-content" style={{ padding: '1rem' }}>
      <style>{`
        :root{
          --primary-500: #2f80ed;
          --primary-600: #2565c8;
          --muted: #7f8c8d;
          --bg: #f5f7fb;
          --card: #ffffff;
          --success: #2ecc71;
          --danger: #e74c3c;
          --glass: rgba(255,255,255,0.6);
        }
        body { background: var(--bg); font-family: "Inter", "Segoe UI", Roboto, sans-serif; color: #2b3742; }
        h2 { color: #1f2d3d; margin: 0 0 .25rem 0; font-weight: 700; }
        p { color: var(--muted); margin: 0 0 .5rem 0; }

        .btn { border-radius: 10px; padding: 8px 14px; font-weight: 600; border: none; cursor: pointer; }
        .btn-success { background: var(--success); color: white; }
        .btn-danger { background: var(--danger); color: white; }

        .card { background: transparent; border: none; }
        .card-body { padding: 0; }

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
        
        .action-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          font-size: 18px;
          font-weight: bold;
        }
        .action-check {
          background-color: #D4EDDA;
          color: #155724;
          border: 2px solid #155724;
        }
        .action-cross {
          background-color: #F8D7DA;
          color: #721C24;
          border: 2px solid #721C24;
        }
      `}</style>

      {/* En-tête */}
      <div style={{ marginBottom: '1rem' }}>
        <h2>Liste des demandes</h2>
        <p style={{ margin: 0 }}>Valider/refuser les demandes</p>
      </div>

      {/* Table */}
      <div className="card" style={{ marginLeft: "-200px" }}>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Nom</th>
                  <th>ID</th>
                  <th>N° Demande</th>
                  <th>Produit</th>
                  <th>Dernière commande</th>
                  <th>Quantité</th>
                  <th>Statut</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {demandes.map(d => (
                  <tr key={d.id}>
                    <td>{d.nom}</td>
                    <td>{d.id}</td>
                    <td className="text-primary">{d.demandeId}</td>
                    <td>{d.produit}</td>
                    <td>{formatDate(d.date)}</td>
                    <td>{d.quantite}</td>
                    <td><StatutBadge statut={d.statut} /></td>
                    <td>
                      {d.statut === "en attente" ? (
                        <>
                          <button
                            className="btn btn-success btn-sm"
                            onClick={() => traiterDemande(d.id, 'accept')}
                            style={{ marginRight: 8 }}
                          >
                            Accepter
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => traiterDemande(d.id, 'reject')}
                          >
                            Refuser
                          </button>
                        </>
                      ) : d.statut === "accepté" ? (
                        <div className="action-icon action-check">✓</div>
                      ) : (
                        <div className="action-icon action-cross">✕</div>
                      )}
                    </td>
                  </tr>
                ))}
                {demandes.length === 0 && (
                  <tr>
                    <td colSpan="8" className="text-center">Aucune demande</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}