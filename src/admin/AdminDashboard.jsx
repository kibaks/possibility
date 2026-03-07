import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import * as usersApi from "../db/usersApi.js";
import * as articlesApi from "../db/articlesApi.js";
import * as categoriesApi from "../db/categoriesApi.js";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, articles: 0, categories: 0 });

  useEffect(() => {
    Promise.all([
      usersApi.getAllUsers(),
      articlesApi.getAllArticles(),
      categoriesApi.getAllCategories(),
    ]).then(([users, articles, categories]) => {
      setStats({ users: users.length, articles: articles.length, categories: categories.length });
    });
  }, []);

  return (
    <div className="admin-dashboard">
      <div className="admin-cards">
        <div className="admin-card">
          <div className="admin-card-icon users" />
          <div className="admin-card-body">
            <span className="admin-card-value">{stats.users}</span>
            <span className="admin-card-label">Utilisateurs</span>
          </div>
          <Link to="/admin/utilisateurs" className="admin-card-link">Gérer</Link>
        </div>
        <div className="admin-card">
          <div className="admin-card-icon articles" />
          <div className="admin-card-body">
            <span className="admin-card-value">{stats.articles}</span>
            <span className="admin-card-label">Articles</span>
          </div>
          <Link to="/admin/articles" className="admin-card-link">Gérer</Link>
        </div>
        <div className="admin-card">
          <div className="admin-card-icon categories" />
          <div className="admin-card-body">
            <span className="admin-card-value">{stats.categories}</span>
            <span className="admin-card-label">Catégories</span>
          </div>
          <Link to="/admin/categories" className="admin-card-link">Gérer</Link>
        </div>
      </div>
      <div className="admin-dashboard-info">
        <p>Les données sont stockées localement (IndexedDB). Utilisez le menu pour gérer les utilisateurs, articles, catégories, thème, widgets et réglages.</p>
      </div>
    </div>
  );
}
