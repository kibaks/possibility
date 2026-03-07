import React, { useEffect, useState } from "react";
import * as menusApi from "../../db/menusApi.js";

export default function AdminMenus() {
  const [menus, setMenus] = useState([]);
  const [items, setItems] = useState([]);
  const [currentMenu, setCurrentMenu] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editingMenu, setEditingMenu] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const [formMenu, setFormMenu] = useState({ name: "", locationId: "header" });
  const [formItem, setFormItem] = useState({ label: "", url: "/", target: "_self", parentId: "" });

  const locations = menusApi.getMenuLocations();

  const loadMenus = () => {
    setLoading(true);
    menusApi.getAllMenus().then((data) => {
      setMenus(data);
      if (data.length && !currentMenu) setCurrentMenu(data[0]);
      setLoading(false);
    });
  };

  useEffect(() => loadMenus(), []);

  useEffect(() => {
    if (!currentMenu) {
      setItems([]);
      return;
    }
    menusApi.getMenuItems(currentMenu.id).then(setItems);
  }, [currentMenu]);

  const openNewMenu = () => {
    setEditingMenu("new");
    setFormMenu({ name: "Nouveau menu", locationId: "header" });
  };

  const openEditMenu = (menu) => {
    setEditingMenu(menu.id);
    setFormMenu({ name: menu.name, locationId: menu.locationId || "header" });
  };

  const saveMenu = (e) => {
    e.preventDefault();
    const payload = editingMenu === "new"
      ? formMenu
      : { ...menus.find((m) => m.id === editingMenu), ...formMenu };
    menusApi.saveMenu(payload).then((saved) => {
      setEditingMenu(null);
      loadMenus();
      if (editingMenu === "new") setCurrentMenu(saved);
    });
  };

  const deleteMenu = (id) => {
    if (!window.confirm("Supprimer ce menu et tous ses éléments ?")) return;
    menusApi.deleteMenu(id).then(() => {
      setCurrentMenu(menus.find((m) => m.id !== id) || null);
      loadMenus();
    });
  };

  const openNewItem = () => {
    setEditingItem("new");
    setFormItem({ label: "", url: "/", target: "_self", parentId: "" });
  };

  const openEditItem = (item) => {
    setEditingItem(item.id);
    setFormItem({
      label: item.label,
      url: item.url || "/",
      target: item.target || "_self",
      parentId: item.parentId || "",
    });
  };

  const saveItem = (e) => {
    e.preventDefault();
    const payload = editingItem === "new"
      ? { menuId: currentMenu.id, order: items.length, ...formItem, parentId: formItem.parentId || null }
      : { ...items.find((i) => i.id === editingItem), ...formItem, parentId: formItem.parentId || null };
    menusApi.saveMenuItem(payload).then(() => {
      setEditingItem(null);
      menusApi.getMenuItems(currentMenu.id).then(setItems);
    });
  };

  const deleteItem = (id) => {
    if (!window.confirm("Supprimer cet élément ?")) return;
    menusApi.deleteMenuItem(id).then(() => menusApi.getMenuItems(currentMenu.id).then(setItems));
  };

  const moveItem = (index, direction) => {
    if (direction === -1 && index === 0) return;
    if (direction === 1 && index >= items.length - 1) return;
    const newOrder = [...items];
    const swap = newOrder[index + direction];
    newOrder[index + direction] = newOrder[index];
    newOrder[index] = swap;
    const orderedIds = newOrder.map((i) => i.id);
    menusApi.reorderMenuItems(currentMenu.id, orderedIds).then(() =>
      menusApi.getMenuItems(currentMenu.id).then(setItems)
    );
  };

  if (loading) return <p className="admin-loading">Chargement…</p>;

  return (
    <div className="admin-page-menus">
      <div className="admin-menus-layout">
        <aside className="admin-menus-sidebar">
          <div className="admin-page-header">
            <h2 className="admin-menus-title">Menus</h2>
            <button type="button" className="btn btn-primary btn-sm" onClick={openNewMenu}>
              Créer un menu
            </button>
          </div>
          <ul className="admin-menus-list">
            {menus.map((menu) => (
              <li key={menu.id} className={currentMenu?.id === menu.id ? "active" : ""}>
                <button
                  type="button"
                  className="admin-menus-list-btn"
                  onClick={() => setCurrentMenu(menu)}
                >
                  <span>{menu.name}</span>
                  <span className="admin-menus-list-location">
                    {locations.find((l) => l.id === menu.locationId)?.label || menu.locationId}
                  </span>
                </button>
                <div className="admin-menus-list-actions">
                  <button type="button" className="admin-btn-icon" onClick={() => openEditMenu(menu)} title="Modifier le menu">
                    ✎
                  </button>
                  <button type="button" className="admin-btn-icon danger" onClick={() => deleteMenu(menu.id)} title="Supprimer">
                    ×
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </aside>

        <div className="admin-menus-content">
          {!currentMenu ? (
            <p className="admin-menus-empty">Sélectionnez un menu ou créez-en un.</p>
          ) : (
            <>
              <div className="admin-page-header">
                <h3 className="admin-menus-content-title">Éléments du menu : {currentMenu.name}</h3>
                <button type="button" className="btn btn-outline btn-sm" onClick={openNewItem}>
                  Ajouter un élément
                </button>
              </div>
              <div className="admin-table-wrapper">
                <table className="admin-table admin-menus-table">
                  <thead>
                    <tr>
                      <th>Libellé</th>
                      <th>URL</th>
                      <th>Cible</th>
                      <th className="col-order">Ordre</th>
                      <th className="col-actions">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item, index) => (
                      <tr key={item.id}>
                        <td>{item.parentId ? "↳ " : ""}{item.label}</td>
                        <td><code className="admin-menu-url">{item.url}</code></td>
                        <td>{item.target === "_blank" ? "Nouvel onglet" : "Même fenêtre"}</td>
                        <td className="col-order">
                          <button type="button" className="admin-btn-icon" onClick={() => moveItem(index, -1)} title="Monter">↑</button>
                          <button type="button" className="admin-btn-icon" onClick={() => moveItem(index, 1)} title="Descendre">↓</button>
                        </td>
                        <td className="col-actions">
                          <button type="button" className="admin-btn-icon" onClick={() => openEditItem(item)} title="Modifier">✎</button>
                          <button type="button" className="admin-btn-icon danger" onClick={() => deleteItem(item.id)} title="Supprimer">×</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {items.length === 0 && (
                  <p className="admin-menus-no-items">Aucun élément. Cliquez sur « Ajouter un élément ».</p>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {editingMenu && (
        <div className="admin-modal-overlay" onClick={() => setEditingMenu(null)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <h3>{editingMenu === "new" ? "Nouveau menu" : "Modifier le menu"}</h3>
            <form onSubmit={saveMenu} className="admin-form">
              <label>
                Nom du menu
                <input
                  type="text"
                  value={formMenu.name}
                  onChange={(e) => setFormMenu((f) => ({ ...f, name: e.target.value }))}
                  required
                />
              </label>
              <label>
                Emplacement
                <select
                  value={formMenu.locationId}
                  onChange={(e) => setFormMenu((f) => ({ ...f, locationId: e.target.value }))}
                >
                  {locations.map((loc) => (
                    <option key={loc.id} value={loc.id}>{loc.label}</option>
                  ))}
                </select>
              </label>
              <div className="admin-form-actions">
                <button type="button" className="btn btn-outline" onClick={() => setEditingMenu(null)}>Annuler</button>
                <button type="submit" className="btn btn-primary">Enregistrer</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {editingItem && currentMenu && (
        <div className="admin-modal-overlay" onClick={() => setEditingItem(null)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <h3>{editingItem === "new" ? "Ajouter un élément" : "Modifier l'élément"}</h3>
            <form onSubmit={saveItem} className="admin-form">
              <label>
                Libellé (texte du lien)
                <input
                  type="text"
                  value={formItem.label}
                  onChange={(e) => setFormItem((f) => ({ ...f, label: e.target.value }))}
                  placeholder="Accueil"
                  required
                />
              </label>
              <label>
                URL
                <input
                  type="text"
                  value={formItem.url}
                  onChange={(e) => setFormItem((f) => ({ ...f, url: e.target.value }))}
                  placeholder="/ ou /services"
                />
              </label>
              <label>
                Ouvrir le lien
                <select
                  value={formItem.target}
                  onChange={(e) => setFormItem((f) => ({ ...f, target: e.target.value }))}
                >
                  <option value="_self">Dans la même fenêtre</option>
                  <option value="_blank">Dans un nouvel onglet</option>
                </select>
              </label>
              <label>
                Élément parent (sous-menu)
                <select
                  value={formItem.parentId}
                  onChange={(e) => setFormItem((f) => ({ ...f, parentId: e.target.value }))}
                >
                  <option value="">— Aucun (niveau racine) —</option>
                  {items.filter((i) => !i.parentId).map((i) => (
                    <option key={i.id} value={i.id}>{i.label}</option>
                  ))}
                </select>
              </label>
              <div className="admin-form-actions">
                <button type="button" className="btn btn-outline" onClick={() => setEditingItem(null)}>Annuler</button>
                <button type="submit" className="btn btn-primary">Enregistrer</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
