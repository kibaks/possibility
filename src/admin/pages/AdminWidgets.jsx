import React, { useEffect, useState } from "react";
import * as widgetsApi from "../../db/widgetsApi.js";

const WIDGET_TYPES = [
  { id: "text", label: "Texte" },
  { id: "html", label: "HTML" },
  { id: "menu", label: "Menu" },
  { id: "search", label: "Recherche" },
];

export default function AdminWidgets() {
  const [zones, setZones] = useState([]);
  const [widgets, setWidgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeZone, setActiveZone] = useState(null);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ type: "text", title: "", config: {} });

  const load = () => {
    setLoading(true);
    Promise.all([widgetsApi.getWidgetZones(), widgetsApi.getAllWidgets()]).then(([z, w]) => {
      setZones(z);
      setWidgets(w);
      if (!activeZone && z.length) setActiveZone(z[0].id);
      setLoading(false);
    });
  };

  useEffect(() => load(), []);

  const zoneWidgets = activeZone ? widgets.filter((w) => w.zoneId === activeZone).sort((a, b) => (a.order ?? 0) - (b.order ?? 0)) : [];

  const openNew = () => {
    setEditing("new");
    setForm({ type: "text", title: "", config: {} });
  };

  const openEdit = (w) => {
    setEditing(w.id);
    setForm({ type: w.type, title: w.title, config: w.config || {} });
  };

  const handleSave = (e) => {
    e.preventDefault();
    const widget = editing === "new"
      ? { zoneId: activeZone, ...form }
      : { ...widgets.find((x) => x.id === editing), ...form };
    widgetsApi.saveWidget(widget).then(() => {
      setEditing(null);
      load();
    });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Supprimer ce widget ?")) return;
    widgetsApi.deleteWidget(id).then(load);
  };

  if (loading) return <p className="admin-loading">Chargement…</p>;

  return (
    <div className="admin-page-widgets">
      <div className="admin-widgets-layout">
        <div className="admin-widgets-zones">
          <h3>Zones</h3>
          {zones.map((z) => (
            <button
              key={z.id}
              type="button"
              className={`admin-zone-btn ${activeZone === z.id ? "active" : ""}`}
              onClick={() => setActiveZone(z.id)}
            >
              {z.name}
            </button>
          ))}
        </div>
        <div className="admin-widgets-list">
          <div className="admin-page-header">
            <h3>{zones.find((z) => z.id === activeZone)?.name || "Widgets"}</h3>
            <button type="button" className="btn btn-primary btn-sm" onClick={openNew} disabled={!activeZone}>
              Ajouter un widget
            </button>
          </div>
          <ul className="admin-widget-list">
            {zoneWidgets.map((w) => (
              <li key={w.id} className="admin-widget-item">
                <span className="admin-widget-title">{w.title || WIDGET_TYPES.find((t) => t.id === w.type)?.label || w.type}</span>
                <span className="admin-widget-type">{w.type}</span>
                <div className="admin-widget-actions">
                  <button type="button" className="btn-link" onClick={() => openEdit(w)}>Modifier</button>
                  <button type="button" className="btn-link danger" onClick={() => handleDelete(w.id)}>Supprimer</button>
                </div>
              </li>
            ))}
          </ul>
          {zoneWidgets.length === 0 && <p className="admin-empty">Aucun widget dans cette zone.</p>}
        </div>
      </div>

      {editing && (
        <div className="admin-modal-overlay" onClick={() => setEditing(null)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <h3>{editing === "new" ? "Nouveau widget" : "Modifier le widget"}</h3>
            <form onSubmit={handleSave} className="admin-form">
              <label>
                Titre
                <input type="text" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
              </label>
              <label>
                Type
                <select value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}>
                  {WIDGET_TYPES.map((t) => (
                    <option key={t.id} value={t.id}>{t.label}</option>
                  ))}
                </select>
              </label>
              <div className="admin-form-actions">
                <button type="button" className="btn btn-outline" onClick={() => setEditing(null)}>Annuler</button>
                <button type="submit" className="btn btn-primary">Enregistrer</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
