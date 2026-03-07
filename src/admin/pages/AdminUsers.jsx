import React, { useEffect, useState } from "react";
import * as usersApi from "../../db/usersApi.js";

const ROLES = ["Administrateur", "Éditeur", "Utilisateur"];

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ nom: "", email: "", role: "Utilisateur", actif: true });

  const load = () => {
    setLoading(true);
    usersApi.getAllUsers().then((data) => {
      setUsers(data);
      setLoading(false);
    });
  };

  useEffect(() => load(), []);

  const toggleSelectAll = () => {
    if (selectedIds.size === users.length) setSelectedIds(new Set());
    else setSelectedIds(new Set(users.map((u) => u.id)));
  };

  const toggleSelect = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const someSelected = selectedIds.size > 0;

  const handleBulkActivate = () => {
    users.forEach((u) => {
      if (selectedIds.has(u.id)) usersApi.saveUser({ ...u, actif: true });
    });
    setSelectedIds(new Set());
    load();
  };

  const handleBulkDeactivate = () => {
    users.forEach((u) => {
      if (selectedIds.has(u.id)) usersApi.saveUser({ ...u, actif: false });
    });
    setSelectedIds(new Set());
    load();
  };

  const handleBulkDelete = () => {
    if (!someSelected || !window.confirm("Supprimer les utilisateurs sélectionnés ?")) return;
    usersApi.deleteUsers([...selectedIds]).then(load);
    setSelectedIds(new Set());
  };

  const handleDeleteOne = (id) => {
    if (!window.confirm("Supprimer cet utilisateur ?")) return;
    usersApi.deleteUser(id).then(load);
  };

  const openEdit = (user) => {
    setEditing(user.id);
    setForm({ nom: user.nom, email: user.email, role: user.role, actif: user.actif });
  };

  const handleSave = (e) => {
    e.preventDefault();
    const user = users.find((u) => u.id === editing) || {};
    usersApi.saveUser({ ...user, ...form }).then(() => {
      setEditing(null);
      setForm({ nom: "", email: "", role: "Utilisateur", actif: true });
      load();
    });
  };

  const openNew = () => {
    setEditing("new");
    setForm({ nom: "", email: "", role: "Utilisateur", actif: true });
  };

  const handleCreate = (e) => {
    e.preventDefault();
    usersApi.saveUser(form).then(() => {
      setEditing(null);
      setForm({ nom: "", email: "", role: "Utilisateur", actif: true });
      load();
    });
  };

  return (
    <div className="admin-page-users">
      <div className="admin-page-header">
        <button type="button" className="btn btn-primary" onClick={openNew}>
          Ajouter un utilisateur
        </button>
      </div>

      {editing && (
        <div className="admin-modal-overlay" onClick={() => setEditing(null)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <h3>{editing === "new" ? "Nouvel utilisateur" : "Modifier l'utilisateur"}</h3>
            <form onSubmit={editing === "new" ? handleCreate : handleSave} className="admin-form">
              <label>
                Nom
                <input
                  type="text"
                  value={form.nom}
                  onChange={(e) => setForm((f) => ({ ...f, nom: e.target.value }))}
                  required
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  required
                />
              </label>
              <label>
                Rôle
                <select
                  value={form.role}
                  onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
                >
                  {ROLES.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </label>
              <label className="admin-form-check">
                <input
                  type="checkbox"
                  checked={form.actif}
                  onChange={(e) => setForm((f) => ({ ...f, actif: e.target.checked }))}
                />
                Actif
              </label>
              <div className="admin-form-actions">
                <button type="button" className="btn btn-outline" onClick={() => setEditing(null)}>Annuler</button>
                <button type="submit" className="btn btn-primary">Enregistrer</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className={`bulk-actions-bar ${someSelected ? "has-selection" : ""}`}>
        <span className="bulk-actions-count">
          {someSelected ? `${selectedIds.size} sélectionné(s)` : "Sélectionnez des lignes"}
        </span>
        <div className="bulk-actions-buttons">
          <button type="button" className="btn btn-outline btn-sm" onClick={handleBulkActivate} disabled={!someSelected}>Activer</button>
          <button type="button" className="btn btn-outline btn-sm" onClick={handleBulkDeactivate} disabled={!someSelected}>Désactiver</button>
          <button type="button" className="btn btn-primary btn-sm btn-danger" onClick={handleBulkDelete} disabled={!someSelected}>Supprimer</button>
        </div>
      </div>

      <div className="table-wrapper">
        {loading ? (
          <p className="admin-loading">Chargement…</p>
        ) : (
          <table className="users-table admin-table">
            <thead>
              <tr>
                <th className="col-checkbox">
                  <input type="checkbox" checked={users.length > 0 && selectedIds.size === users.length} onChange={toggleSelectAll} aria-label="Tout sélectionner" />
                </th>
                <th>Nom</th>
                <th>Email</th>
                <th>Rôle</th>
                <th>Statut</th>
                <th className="col-actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="col-checkbox">
                    <input type="checkbox" checked={selectedIds.has(user.id)} onChange={() => toggleSelect(user.id)} aria-label={`Sélectionner ${user.nom}`} />
                  </td>
                  <td>{user.nom}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>
                    <span className={`badge badge-${user.actif ? "actif" : "inactif"}`}>{user.actif ? "Actif" : "Inactif"}</span>
                  </td>
                  <td className="col-actions">
                    <button type="button" className="btn-link" onClick={() => openEdit(user)}>Modifier</button>
                    <button type="button" className="btn-link danger" onClick={() => handleDeleteOne(user.id)}>Supprimer</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      {!loading && users.length === 0 && (
        <p className="admin-empty">Aucun utilisateur. Cliquez sur « Ajouter un utilisateur ».</p>
      )}
    </div>
  );
}
