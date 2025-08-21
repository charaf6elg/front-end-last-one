import React, { useState, useEffect } from 'react';
import '../App.css'; // ou './App.css' selon le chemin relatif

const fournisseursInitial = [
  { idFiscal: "FR123456", nom: "ABC Fournitures", adresse: "12 Rue du Marché, Paris", tel: "01 23 45 67 89", contratName: "contrat1.pdf", contratUrl: null },
  { idFiscal: "FR654321", nom: "Office Pro", adresse: "8 Avenue de la République, Lyon", tel: "04 56 78 90 12", contratName: null, contratUrl: null },
  { idFiscal: "FR987654", nom: "Papeterie Express", adresse: "25 Boulevard Voltaire, Marseille", tel: "05 67 89 01 23", contratName: "contrat3.pdf", contratUrl: null }
];

export default function Fournisseurs() {
  const [fournisseurs, setFournisseurs] = useState(() =>
    fournisseursInitial.map(f => ({ ...f }))
  );

  const [modalType, setModalType] = useState(null); // 'add' | 'edit' | null
  const [activeIdFiscal, setActiveIdFiscal] = useState(null);
  const initialForm = { idFiscal: '', nom: '', adresse: '', tel: '', contratFile: null };
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    // placeholder si tu veux précharger des URLs depuis serveur
  }, []);

  const ouvrirAjouter = () => {
    setForm(initialForm);
    setActiveIdFiscal(null);
    setModalType('add');
  };

  const ouvrirModifier = (f) => {
    setForm({ idFiscal: f.idFiscal, nom: f.nom || '', adresse: f.adresse || '', tel: f.tel || '', contratFile: null });
    setActiveIdFiscal(f.idFiscal);
    setModalType('edit');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    setForm(prev => ({ ...prev, contratFile: file || null }));
  };

  // --- Télécharger (au lieu d'ouvrir) ---
  const telechargerContrat = (f) => {
    if (!f.contratUrl) {
      alert('Aucun contrat disponible pour ce fournisseur.');
      return;
    }

    try {
      const link = document.createElement('a');
      link.href = f.contratUrl;
      // nom de fichier proposé : contratName si présent sinon idFiscal + extension pdf par défaut
      const defaultName = f.contratName || `${f.idFiscal}-contrat.pdf`;
      link.download = defaultName;
      // ajouter au DOM, cliquer, puis retirer
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Si l'URL est un objectURL (créé côté client), on peut la révoquer après un court délai
      // pour s'assurer que le téléchargement a bien été lancé.
      if (f.contratUrl.startsWith('blob:')) {
        setTimeout(() => {
          try { URL.revokeObjectURL(f.contratUrl); } catch (e) {}
          // mettre à jour l'état pour enlever l'URL si tu préfères
          setFournisseurs(prev => prev.map(x => x.idFiscal === f.idFiscal ? { ...x, contratUrl: null } : x));
        }, 1500);
      }
    } catch (err) {
      console.error('Erreur téléchargement contrat', err);
      alert("Impossible de télécharger le contrat.");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const idFiscalTrim = (form.idFiscal || '').trim();
    const nomTrim = (form.nom || '').trim();

    if (!idFiscalTrim || !nomTrim) {
      alert('Identifiant fiscal et nom sont requis.');
      return;
    }

    if (modalType === 'add') {
      if (fournisseurs.some(f => f.idFiscal === idFiscalTrim)) {
        alert("Un fournisseur avec cet identifiant fiscal existe déjà.");
        return;
      }

      let contratName = null;
      let contratUrl = null;
      if (form.contratFile) {
        contratName = form.contratFile.name;
        contratUrl = URL.createObjectURL(form.contratFile); // object URL côté client
      }

      const nouveau = {
        idFiscal: idFiscalTrim,
        nom: nomTrim,
        adresse: form.adresse?.trim() || '',
        tel: form.tel?.trim() || '',
        contratName,
        contratUrl,
      };

      setFournisseurs(prev => [...prev, nouveau]);
      setModalType(null);
      setForm(initialForm);
    }

    if (modalType === 'edit' && activeIdFiscal) {
      setFournisseurs(prev => prev.map(f => {
        if (f.idFiscal !== activeIdFiscal) return f;
        return {
          ...f,
          nom: nomTrim,
          adresse: form.adresse?.trim() || '',
          tel: form.tel?.trim() || '',
          // on ne touche pas à contratName/contratUrl en edit (upload seulement à l'ajout ici)
        };
      }));
      setModalType(null);
      setActiveIdFiscal(null);
      setForm(initialForm);
    }
  };

  const handleSupprimer = (idFiscal) => {
    if (!window.confirm('Voulez-vous vraiment supprimer ce fournisseur ?')) return;

    const toDelete = fournisseurs.find(f => f.idFiscal === idFiscal);
    if (toDelete?.contratUrl) {
      try { URL.revokeObjectURL(toDelete.contratUrl); } catch (e) {}
    }

    setFournisseurs(prev => prev.filter(f => f.idFiscal !== idFiscal));
    if (activeIdFiscal === idFiscal) {
      setModalType(null);
      setActiveIdFiscal(null);
    }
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
        }
        body { background: var(--bg); font-family: "Inter", "Segoe UI", Roboto, sans-serif; color: #2b3742; }
        h2 { color: #1f2d3d; margin: 0 0 .5rem 0; font-weight: 700; }
        .btn { border-radius: 10px; padding: 8px 12px; font-weight: 600; border: none; cursor: pointer; }
        .btn-primary { background: linear-gradient(90deg, var(--primary-500), var(--primary-600)); color: white; box-shadow: 0 6px 18px rgba(47,128,237,0.16); }
        .btn-primary:hover { transform: translateY(-2px); }
        .btn-warning { background: #f39c12; color: white; }
        .btn-danger { background: var(--danger); color: white; }
        .btn-secondary { background: #f3f4f6; color: #111827; border: 1px solid #e5e8eb; }
        .btn-link { background: transparent; border: none; color: var(--primary-500); cursor: pointer; text-decoration: underline; padding: 0; }
        .card { background: transparent; border: none; }
        .card-body { padding: 0; }
        .table { width: 100%; border-collapse: collapse; background: var(--card); border-radius: 12px; overflow: hidden; box-shadow: 0 8px 28px rgba(18,38,63,0.06); margin-bottom: 1rem; }
        .table thead { background: linear-gradient(90deg, rgba(47,128,237,1), rgba(37,101,200,1)); color: white; }
        .table th, .table td { padding: 12px 14px; text-align: left; vertical-align: middle; font-size: 0.95rem; border-bottom: 1px solid rgba(16,24,32,0.04); }
        .table tbody tr { transition: background .12s ease, transform .12s ease; }
        .table tbody tr:hover { background: linear-gradient(90deg, rgba(47,128,237,0.03), rgba(255,255,255,0.0)); transform: translateY(-2px); }
        .text-center { text-align: center; }
        .muted { color: var(--muted); }
        .overlay { position: fixed; inset: 0; background: linear-gradient(180deg, rgba(12,18,28,0.45), rgba(12,18,28,0.55)); display: flex; align-items: center; justify-content: center; z-index: 2000; padding: 1rem; }
        .dialog { width: 100%; max-width: 720px; background: var(--card); border-radius: 12px; padding: 16px; box-shadow: 0 20px 60px rgba(10,20,40,0.35); }
        .dialog h3 { margin: 0 0 12px 0; color: #1f2d3d; }
        .form-group { margin-bottom: .9rem; }
        .form-group label { display:block; font-weight:600; margin-bottom:.35rem; color: #2b3742; }
        .form-control { width:100%; padding:.5rem .6rem; border:1px solid #e5ecf2; border-radius:8px; box-sizing: border-box; font-size: .95rem; }
        @media (max-width: 680px) {
          .table thead { display: none; }
          .table tbody tr { display: grid; grid-template-columns: 1fr; gap: 8px; padding: 10px; border-bottom: 1px solid rgba(16,24,32,0.04); }
          .table tbody td { padding: 6px 0; }
          .dialog { max-width: 96%; }
        }
      `}</style>

      <h2>Liste des fournisseurs</h2>

      <div style={{ marginBottom: '1rem', textAlign: 'right' }}>
        <button className="btn btn-primary" onClick={ouvrirAjouter}>+ Ajouter</button>
      </div>

      <div className="card" style={{ marginLeft: "-200px" }}>
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-bordered">
              <thead>
                <tr>
                  <th>Identifiant Fiscal</th>
                  <th>Nom</th>
                  <th>Adresse</th>
                  <th>Téléphone</th>
                  <th>Contrat</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {fournisseurs.map(f => (
                  <tr key={f.idFiscal}>
                    <td>{f.idFiscal}</td>
                    <td>{f.nom}</td>
                    <td>{f.adresse}</td>
                    <td>{f.tel}</td>
                    <td>
                      {f.contratName ? (
                        <>
                          <span style={{ marginRight: 8 }}>{f.contratName}</span>
                          <button className="btn btn-link btn-sm" onClick={() => telechargerContrat(f)}>Télécharger</button>
                        </>
                      ) : <em>—</em>}
                    </td>
                    <td>
                      <button className="btn btn-warning btn-sm" onClick={() => ouvrirModifier(f)} style={{ marginRight: '.4rem' }}>
                        Modifier
                      </button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleSupprimer(f.idFiscal)}>
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}

                {!fournisseurs.length && (
                  <tr><td colSpan="6" className="text-center">Aucun fournisseur</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {modalType && (
        <div className="overlay" onClick={(e) => { if (e.target === e.currentTarget) { setModalType(null); setForm(initialForm); setActiveIdFiscal(null); } }}>
          <div className="dialog" style={{ maxWidth: 700 }}>
            <h3>{modalType === 'add' ? 'Ajouter un fournisseur' : 'Modifier le fournisseur'}</h3>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Identifiant fiscal</label>
                <input
                  name="idFiscal"
                  value={form.idFiscal}
                  onChange={handleChange}
                  className="form-control"
                  required
                  placeholder="ex: FR123456"
                  readOnly={modalType === 'edit'}
                />
              </div>

              <div className="form-group">
                <label>Nom</label>
                <input name="nom" value={form.nom} onChange={handleChange} className="form-control" required />
              </div>

              <div className="form-group">
                <label>Adresse</label>
                <input name="adresse" value={form.adresse} onChange={handleChange} className="form-control" />
              </div>

              <div className="form-group">
                <label>N° téléphone</label>
                <input name="tel" value={form.tel} onChange={handleChange} className="form-control" />
              </div>

              {modalType === 'add' && (
                <div className="form-group">
                  <label>Télécharger contrat (PDF / image)</label>
                  <input type="file" accept=".pdf,image/*" onChange={handleFileChange} className="form-control" />
                </div>
              )}

              {modalType === 'edit' && activeIdFiscal && (() => {
                const f = fournisseurs.find(x => x.idFiscal === activeIdFiscal);
                return (
                  <div className="form-group">
                    <label>Contrat existant</label>
                    <div>
                      {f?.contratName ? (
                        <>
                          <span style={{ marginRight: 8 }}>{f.contratName}</span>
                          <button type="button" className="btn btn-link btn-sm" onClick={() => telechargerContrat(f)}>Télécharger</button>
                        </>
                      ) : <em>Aucun contrat</em>}
                    </div>
                  </div>
                );
              })()}

              <div style={{ marginTop: '.75rem', display: 'flex', gap: '.5rem' }}>
                <button type="submit" className="btn btn-primary">{modalType === 'add' ? 'Enregistrer' : 'Enregistrer les modifications'}</button>
                <button type="button" className="btn btn-secondary" onClick={() => { setModalType(null); setForm(initialForm); setActiveIdFiscal(null); }}>Annuler</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
