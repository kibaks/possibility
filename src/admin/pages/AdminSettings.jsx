import React, { useEffect, useState } from "react";
import * as settingsApi from "../../db/settingsApi.js";

const PERMALINK_OPTIONS = [
  { value: "post", label: "Par défaut (?p=123)" },
  { value: "day", label: "Jour et nom (/%year%/%monthnum%/%day%/%postname%/) " },
  { value: "month", label: "Mois et nom (/%year%/%monthnum%/%postname%/) " },
  { value: "category", label: "Catégorie (/%category%/%postname%/) " },
];

export default function AdminSettings() {
  const [settings, setSettings] = useState(settingsApi.DEFAULTS);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    settingsApi.getSettings().then(setSettings).finally(() => setLoading(false));
  }, []);

  const update = (key, value) => {
    setSettings((s) => ({ ...s, [key]: value }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    settingsApi.setSettings(settings).then(() => {
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    });
  };

  if (loading) return <p className="admin-loading">Chargement…</p>;

  return (
    <div className="admin-page-settings">
      <form onSubmit={handleSave} className="admin-form admin-form-settings">
        <section className="admin-settings-section">
          <h3>Réglages généraux</h3>
          <label>
            Titre du site
            <input
              type="text"
              value={settings.siteTitle}
              onChange={(e) => update("siteTitle", e.target.value)}
            />
          </label>
          <label>
            Slogan / description
            <input
              type="text"
              value={settings.tagline}
              onChange={(e) => update("tagline", e.target.value)}
            />
          </label>
          <label>
            Articles par page
            <input
              type="text"
              value={settings.postsPerPage}
              onChange={(e) => update("postsPerPage", e.target.value)}
            />
          </label>
          <label>
            Fuseau horaire
            <input
              type="text"
              value={settings.timezone}
              onChange={(e) => update("timezone", e.target.value)}
            />
          </label>
        </section>
        <section className="admin-settings-section">
          <h3>Permaliens</h3>
          <label>
            Structure des permaliens pour les articles
            <select
              value={settings.permalinkStructure}
              onChange={(e) => update("permalinkStructure", e.target.value)}
            >
              {PERMALINK_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </label>
        </section>
        <div className="admin-form-actions">
          <button type="submit" className="btn btn-primary">
            {saved ? "Enregistré ✓" : "Enregistrer les réglages"}
          </button>
        </div>
      </form>
    </div>
  );
}
