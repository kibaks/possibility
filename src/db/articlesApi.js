/**
 * API Articles - CRUD IndexedDB
 */

import { runRead, runWrite, STORES } from "./indexedDB.js";

export async function getAllArticles() {
  return runRead(STORES.articles, (store) => store.getAll());
}

export async function getArticleById(id) {
  return runRead(STORES.articles, (store) => store.get(id));
}

function slugify(text) {
  return String(text)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");
}

export async function saveArticle(article) {
  const now = new Date().toISOString();
  const payload = {
    id: article.id || crypto.randomUUID(),
    title: article.title ?? "",
    slug: article.slug || slugify(article.title || ""),
    content: article.content ?? "",
    excerpt: article.excerpt ?? "",
    categoryIds: Array.isArray(article.categoryIds) ? article.categoryIds : [],
    status: article.status ?? "brouillon",
    authorId: article.authorId ?? null,
    createdAt: article.createdAt || now,
    updatedAt: now,
  };
  return runWrite(STORES.articles, (store) => store.put(payload));
}

export async function deleteArticle(id) {
  return runWrite(STORES.articles, (store) => store.delete(id));
}
