import React, { useEffect, useState } from "react";
import * as themeApi from "../../db/themeApi.js";

const FONTS = [
  { value: "system-ui", label: "System UI" },
  { value: "Georgia", label: "Georgia" },
  { value: "'Segoe UI'", label: "Segoe UI" },
  { value: "Inter", label: "Inter" },
];

export default function AdminTheme() {
  const [theme, setTheme] = useState(themeApi.DEFAULTS);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    themeApi.getTheme().then(setTheme).finally(() => setLoading(false));
  }, []);

  const update = (key, value) => {
    setTheme((t) => ({ ...t, [key]: value }));
    themeApi.setThemeOption(key, value);
  };

  const handleSave = (e) => {
    e.preventDefault();
    themeApi.setTheme(theme).then(() => {
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    });
  };

  if (loading) return <p className="admin-loading">Chargement…</p>;

  return (
    <div className="admin-page-theme">
      <form onSubmit={handleSave} className="admin-form admin-form-theme">
        <section className="admin-theme-section">
          <h3>Couleurs</h3>
          <label>
            Couleur primaire
            <div className="admin-color-row">
              <input
                type="color"
                value={theme.primaryColor}
                onChange={(e) => update("primaryColor", e.target.value)}
              />
              <input
                type="text"
                value={theme.primaryColor}
                onChange={(e) => update("primaryColor", e.target.value)}
                className="admin-color-hex"
              />
            </div>
          </label>
          <label>
            Couleur secondaire
            <div className="admin-color-row">
              <input
                type="color"
                value={theme.secondaryColor}
                onChange={(e) => update("secondaryColor", e.target.value)}
              />
              <input
                type="text"
                value={theme.secondaryColor}
                onChange={(e) => update("secondaryColor", e.target.value)}
                className="admin-color-hex"
              />
            </div>
          </label>
        </section>
        <section className="admin-theme-section">
          <h3>Typographie</h3>
          <label>
            Police titres
            <select value={theme.fontHeading} onChange={(e) => update("fontHeading", e.target.value)}>
              {FONTS.map((f) => (
                <option key={f.value} value={f.value}>{f.label}</option>
              ))}
            </select>
          </label>
          <label>
            Police corps
            <select value={theme.fontBody} onChange={(e) => update("fontBody", e.target.value)}>
              {FONTS.map((f) => (
                <option key={f.value} value={f.value}>{f.label}</option>
              ))}
            </select>
          </label>
        </section>
        <section className="admin-theme-section">
          <h3>Style</h3>
          <label>
            Rayon des bordures
            <input
              type="text"
              value={theme.borderRadius}
              onChange={(e) => update("borderRadius", e.target.value)}
              placeholder="0.75rem"
            />
          </label>
        </section>
        <div className="admin-form-actions">
          <button type="submit" className="btn btn-primary">
            {saved ? "Enregistré ✓" : "Enregistrer les modifications"}
          </button>
        </div>
      </form>
      <div className="admin-theme-preview" style={{ "--preview-primary": theme.primaryColor, "--preview-secondary": theme.secondaryColor }}>
        <p>Aperçu : bouton <button type="button" className="btn-preview">Primaire</button></p>
      </div>
    </div>
  );
}
