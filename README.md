# MOUTII PARFUMS — Projet E-commerce

Application e-commerce complète pour la vente de parfums de luxe.

## 🛠️ Stack Technique

| Couche | Technologie |
|--------|-------------|
| Backend | Laravel 11 + Sanctum |
| Frontend | React 18 + Vite + TailwindCSS |
| Base de données | SQLite (développement) |
| Authentification | Laravel Sanctum (tokens) |

---

## 📁 Structure du Projet

```
ecommerce-projet/
├── backend/     → API Laravel (port 8000)
└── frontend/    → App React (port 5173)
```

---

## 🚀 Installation & Démarrage

### Backend (Laravel)

```bash
cd backend
cp .env.example .env
composer install
php artisan key:generate
php artisan migrate --seed
php artisan storage:link
php artisan serve --port=8000
```

### Frontend (React)

```bash
cd frontend
npm install
npm run dev
```

L'application sera accessible sur **http://localhost:5173**

---

## 🔐 Compte Administrateur par défaut

Après `php artisan migrate --seed`, un compte admin est créé.
Consultez le seeder `AdminSeeder.php` pour les identifiants.

---

## ✨ Fonctionnalités

- 🛒 **Boutique** : Catalogue produits, filtres par catégorie, page produit détaillée
- 🔐 **Authentification** : Inscription, Connexion, Gestion de compte
- 📦 **Commandes** : Panier, Paiement à la livraison (COD), Suivi commandes
- 🛠️ **Administration** :
  - Tableau de bord avec statistiques
  - Gestion des Produits (CRUD + upload image)
  - Gestion des Catégories
  - Gestion des Commandes (mise à jour de statut)
  - Gestion des Utilisateurs

---

## 🌍 Internationalisation

L'ensemble de l'interface est en **français**.
