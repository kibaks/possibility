import React, { useEffect, useState } from "react";
import * as categoriesApi from "../../db/categoriesApi.js";

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", slug: "", description: "", parentId: "" });

  const load = () => {
    setLoading(true);
    categoriesApi.getAllCategories().then((data) => {
      setCategories(data);
      setLoading(false);
    });
  };

  useEffect(() => load(), []);

  const openEdit = (cat) => {
    setEditing(cat.id);
    setForm({ name: cat.name, slug: cat.slug, description: cat.description || "", parentId: cat.parentId || "" });
  };

  const openNew = () => {
    setEditing("new");
    setForm({ name: "", slug: "", description: "", parentId: "" });
  };

  const handleSave = (e) => {
    e.preventDefault();
    const cat = categories.find((c) => c.id === editing) || {};
    const payload = editing === "new" ? { ...form, parentId: form.parentId || null } : { ...cat, ...form, parentId: form.parentId || null };
    categoriesApi.saveCategory(payload).then(() => {
      setEditing(null);
      load();
    });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Supprimer cette catégorie ?")) return;
    categoriesApi.deleteCategory(id).then(load);
  };

  return (
    <div className="admin-page-categories">
      <div className="admin-page-header">
        <button type="button" className="btn btn-primary" onClick={openNew}>
          Nouvelle catégorie
        </button>
      </div>

      {editing && (
        <div className="admin-modal-overlay" onClick={() => setEditing(null)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <h3>{editing === "new" ? "Nouvelle catégorie" : "Modifier la catégorie"}</h3>
            <form onSubmit={handleSave} className="admin-form">
              <label>
                Nom
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  required
                />
              </label>
              <label>
                Slug
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                />
              </label>
              <label>
                Parent
                <select value={form.parentId} onChange={(e) => setForm((f) => ({ ...f, parentId: e.target.value }))}>
                  <option value="">— Aucun —</option>
                  {categories.filter((c) => c.id !== editing).map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </label>
              <label>
                Description
                <textarea value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} rows={2} />
              </label>
              <div className="admin-form-actions">
                <button type="button" className="btn btn-outline" onClick={() => setEditing(null)}>Annuler</button>
                <button type="submit" className="btn btn-primary">Enregistrer</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="table-wrapper">
        {loading ? (
          <p className="admin-loading">Chargement…</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Slug</th>
                <th>Description</th>
                <th className="col-actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((cat) => (
                <tr key={cat.id}>
                  <td>{cat.name}</td>
                  <td><code>{cat.slug}</code></td>
                  <td>{cat.description || "—"}</td>
                  <td className="col-actions">
                    <button type="button" className="btn-link" onClick={() => openEdit(cat)}>Modifier</button>
                    <button type="button" className="btn-link danger" onClick={() => handleDelete(cat.id)}>Supprimer</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      {!loading && categories.length === 0 && (
        <p className="admin-empty">Aucune catégorie. Cliquez sur « Nouvelle catégorie ».</p>
      )}
    </div>
  );
}
