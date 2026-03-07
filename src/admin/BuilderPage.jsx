import React, { useCallback, useEffect, useState } from "react";
import * as builderApi from "../db/builderApi.js";

const ELEMENT_TYPES = [
  { type: "heading", label: "Titre", default: { level: 2, text: "Titre" } },
  { type: "paragraph", label: "Paragraphe", default: { text: "Texte du paragraphe." } },
  { type: "button", label: "Bouton", default: { text: "Bouton", href: "#" } },
  { type: "columns", label: "Colonnes", default: { count: 2 } },
  { type: "spacer", label: "Espaceur", default: { height: "2rem" } },
];

export default function BuilderPage() {
  const [pages, setPages] = useState([]);
  const [currentPage, setCurrentPage] = useState(null);
  const [sections, setSections] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadPages = useCallback(() => {
    builderApi.getAllBuilderPages().then((list) => {
      setPages(list);
      setLoading(false);
    });
  }, []);

  useEffect(() => loadPages(), [loadPages]);

  useEffect(() => {
    if (!currentPage) {
      setSections([]);
      return;
    }
    setSections(currentPage.sections || []);
  }, [currentPage]);

  const createPage = () => {
    const page = { title: "Nouvelle page", slug: "", sections: [] };
    builderApi.saveBuilderPage(page).then(() => {
      loadPages();
      setCurrentPage(page);
    });
  };

  const selectPage = (p) => {
    setCurrentPage(p);
    setSelectedId(null);
  };

  const addElement = (elemDef) => {
    const section = {
      id: crypto.randomUUID(),
      type: elemDef.type,
      ...elemDef.default,
    };
    const next = [...sections, section];
    setSections(next);
    savePageSections(next);
    setSelectedId(section.id);
  };

  const savePageSections = (nextSections) => {
    if (!currentPage) return;
    const updated = { ...currentPage, sections: nextSections };
    builderApi.saveBuilderPage(updated).then(() => {
      setCurrentPage(updated);
    });
  };

  const updateSection = (id, data) => {
    const next = sections.map((s) => (s.id === id ? { ...s, ...data } : s));
    setSections(next);
    savePageSections(next);
  };

  const removeSection = (id) => {
    const next = sections.filter((s) => s.id !== id);
    setSections(next);
    savePageSections(next);
    setSelectedId(null);
  };

  const moveSection = (id, dir) => {
    const i = sections.findIndex((s) => s.id === id);
    if (i < 0) return;
    const j = dir === "up" ? i - 1 : i + 1;
    if (j < 0 || j >= sections.length) return;
    const next = [...sections];
    [next[i], next[j]] = [next[j], next[i]];
    setSections(next);
    savePageSections(next);
  };

  if (loading) return <p className="admin-loading">Chargement…</p>;

  return (
    <div className="builder-layout">
      <div className="builder-sidebar-left">
        <h3>Éléments</h3>
        {ELEMENT_TYPES.map((elem) => (
          <button
            key={elem.type}
            type="button"
            className="builder-element-btn"
            onClick={() => addElement(elem)}
          >
            {elem.label}
          </button>
        ))}
        <hr />
        <h3>Pages</h3>
        <button type="button" className="btn btn-outline btn-sm" onClick={createPage}>
          Nouvelle page
        </button>
        <ul className="builder-pages-list">
          {pages.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                className={currentPage?.id === p.id ? "active" : ""}
                onClick={() => selectPage(p)}
              >
                {p.title || "Sans titre"}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="builder-canvas">
        {!currentPage ? (
          <div className="builder-empty">
            <p>Sélectionnez une page ou créez-en une nouvelle.</p>
          </div>
        ) : (
          <div className="builder-sections">
            {sections.map((section) => (
              <div
                key={section.id}
                className={`builder-section ${selectedId === section.id ? "selected" : ""}`}
                onClick={(e) => { e.stopPropagation(); setSelectedId(section.id); }}
              >
                <div className="builder-section-toolbar">
                  <span className="builder-section-type">{section.type}</span>
                  <button type="button" className="builder-section-btn" onClick={() => moveSection(section.id, "up")} title="Monter">↑</button>
                  <button type="button" className="builder-section-btn" onClick={() => moveSection(section.id, "down")} title="Descendre">↓</button>
                  <button type="button" className="builder-section-btn danger" onClick={() => removeSection(section.id)} title="Supprimer">×</button>
                </div>
                <div className="builder-section-content">
                  {section.type === "heading" && (
                    <input
                      type="text"
                      value={section.text ?? ""}
                      onChange={(e) => updateSection(section.id, { text: e.target.value })}
                      className="builder-inline-input"
                    />
                  )}
                  {section.type === "paragraph" && (
                    <textarea
                      value={section.text ?? ""}
                      onChange={(e) => updateSection(section.id, { text: e.target.value })}
                      className="builder-inline-textarea"
                      rows={2}
                    />
                  )}
                  {section.type === "button" && (
                    <>
                      <input
                        type="text"
                        value={section.text ?? ""}
                        onChange={(e) => updateSection(section.id, { text: e.target.value })}
                        placeholder="Texte"
                      />
                      <input
                        type="text"
                        value={section.href ?? ""}
                        onChange={(e) => updateSection(section.id, { href: e.target.value })}
                        placeholder="Lien"
                      />
                    </>
                  )}
                  {section.type === "columns" && <span>{section.count || 2} colonnes</span>}
                  {section.type === "spacer" && <span>Espace ({section.height || "2rem"})</span>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="builder-sidebar-right">
        <h3>Propriétés</h3>
        {selectedId && (() => {
          const section = sections.find((s) => s.id === selectedId);
          if (!section) return null;
          return (
            <div className="builder-props">
              <p><strong>Type :</strong> {section.type}</p>
              <p><strong>ID :</strong> <code>{section.id.slice(0, 8)}…</code></p>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
