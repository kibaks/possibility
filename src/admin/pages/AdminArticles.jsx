import React, { useEffect, useState } from "react";
import * as articlesApi from "../../db/articlesApi.js";
import * as categoriesApi from "../../db/categoriesApi.js";

const STATUSES = [{ value: "brouillon", label: "Brouillon" }, { value: "publie", label: "Publié" }];

export default function AdminArticles() {
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: "", slug: "", content: "", excerpt: "", categoryIds: [], status: "brouillon" });

  const load = () => {
    setLoading(true);
    Promise.all([articlesApi.getAllArticles(), categoriesApi.getAllCategories()]).then(([arts, cats]) => {
      setArticles(arts);
      setCategories(cats);
      setLoading(false);
    });
  };

  useEffect(() => load(), []);

  const openEdit = (article) => {
    setEditing(article.id);
    setForm({
      title: article.title,
      slug: article.slug,
      content: article.content,
      excerpt: article.excerpt,
      categoryIds: article.categoryIds || [],
      status: article.status || "brouillon",
    });
  };

  const openNew = () => {
    setEditing("new");
    setForm({ title: "", slug: "", content: "", excerpt: "", categoryIds: [], status: "brouillon" });
  };

  const toggleCategory = (id) => {
    setForm((f) => ({
      ...f,
      categoryIds: f.categoryIds.includes(id) ? f.categoryIds.filter((x) => x !== id) : [...f.categoryIds, id],
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    const article = articles.find((a) => a.id === editing) || {};
    const payload = editing === "new" ? form : { ...article, ...form };
    articlesApi.saveArticle(payload).then(() => {
      setEditing(null);
      load();
    });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Supprimer cet article ?")) return;
    articlesApi.deleteArticle(id).then(load);
  };

  const getCategoryNames = (ids) => {
    return (ids || []).map((id) => categories.find((c) => c.id === id)?.name).filter(Boolean).join(", ") || "—";
  };

  return (
    <div className="admin-page-articles">
      <div className="admin-page-header">
        <button type="button" className="btn btn-primary" onClick={openNew}>
          Nouvel article
        </button>
      </div>

      {editing && (
        <div className="admin-modal-overlay" onClick={() => setEditing(null)}>
          <div className="admin-modal admin-modal-lg" onClick={(e) => e.stopPropagation()}>
            <h3>{editing === "new" ? "Nouvel article" : "Modifier l'article"}</h3>
            <form onSubmit={handleSave} className="admin-form">
              <label>
                Titre
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  required
                />
              </label>
              <label>
                Slug (URL)
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                  placeholder="auto si vide"
                />
              </label>
              <label>
                Extrait
                <textarea value={form.excerpt} onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))} rows={2} />
              </label>
              <label>
                Contenu
                <textarea value={form.content} onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))} rows={6} />
              </label>
              <label>
                Statut
                <select value={form.status} onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}>
                  {STATUSES.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </label>
              <div className="admin-form-group">
                <span className="admin-form-label">Catégories</span>
                <div className="admin-form-checkboxes">
                  {categories.map((c) => (
                    <label key={c.id} className="admin-form-check">
                      <input
                        type="checkbox"
                        checked={form.categoryIds.includes(c.id)}
                        onChange={() => toggleCategory(c.id)}
                      />
                      {c.name}
                    </label>
                  ))}
                </div>
              </div>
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
                <th>Titre</th>
                <th>Catégories</th>
                <th>Statut</th>
                <th className="col-actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              {articles.map((art) => (
                <tr key={art.id}>
                  <td>{art.title || "Sans titre"}</td>
                  <td>{getCategoryNames(art.categoryIds)}</td>
                  <td><span className={`badge badge-${art.status === "publie" ? "actif" : "inactif"}`}>{art.status === "publie" ? "Publié" : "Brouillon"}</span></td>
                  <td className="col-actions">
                    <button type="button" className="btn-link" onClick={() => openEdit(art)}>Modifier</button>
                    <button type="button" className="btn-link danger" onClick={() => handleDelete(art.id)}>Supprimer</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      {!loading && articles.length === 0 && (
        <p className="admin-empty">Aucun article. Cliquez sur « Nouvel article ».</p>
      )}
    </div>
  );
}
