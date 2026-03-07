/**
 * Schéma IndexedDB - Structure type WordPress
 * Base de données locale pour le CMS (utilisateurs, articles, catégories, thème, widgets, réglages).
 */

export const DB_NAME = "PossibilityCMS";
export const DB_VERSION = 2;

export const STORES = {
  users: "users",
  articles: "articles",
  categories: "categories",
  settings: "settings",
  theme: "theme",
  widgetZones: "widgetZones",
  widgets: "widgets",
  builderPages: "builderPages",
  menus: "menus",
  menuItems: "menuItems",
};

/** Index pour requêtes fréquentes */
export const INDEXES = {
  articles: [
    { name: "status", keyPath: "status" },
    { name: "authorId", keyPath: "authorId" },
    { name: "createdAt", keyPath: "createdAt" },
  ],
  categories: [{ name: "parentId", keyPath: "parentId" }],
  widgets: [
    { name: "zoneId", keyPath: "zoneId" },
    { name: "order", keyPath: "order" },
  ],
  menuItems: [
    { name: "menuId", keyPath: "menuId" },
    { name: "parentId", keyPath: "parentId" },
    { name: "order", keyPath: "order" },
  ],
};
