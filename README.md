# Qanoun.ma — قانون.ما 🇲🇦

> **Plateforme LegalTech marocaine** — Consultations juridiques automatisées, fiables et sourcées basées sur le droit marocain.

---

## 📸 Aperçu du Projet

Qanoun.ma est conçu pour offrir un accès simple, rapide et fiable au droit marocain. Il permet d'interagir en **Darija**, **Arabe** et **Français** pour obtenir des explications juridiques sourcées (Code Pénal, Code du Travail, D.O.C., Moudawana, Code de Commerce).

---

## 🏗️ Architecture du Projet

Le projet suit une **architecture découplée et évolutive** :

```text
qanoun-gpt/
├── frontend/                  → Application Next.js 15 (App Router, Tailwind CSS v4, shadcn/ui)
│   ├── src/
│   │   ├── app/               → Pages (Landing, Auth, Dashboard, Pricing, FAQ, Contact)
│   │   ├── components/        → UI Components (Landing sections, Navbar, DashboardSidebar, shadcn)
│   │   ├── contexts/          → State (AuthContext with JWT persistence)
│   │   └── lib/               → Utility helpers (Tailwind merge)
│   ├── Dockerfile             → Multi-stage build (Standalone Node.js runner)
│   └── package.json
│
├── backend/                   → REST API Spring Boot 3.3 (Architecture Hexagonale)
│   ├── src/main/java/ma/qanoun/api/
│   │   ├── domain/            → Noyau métier indépendant (Models, Ports In/Out, Services)
│   │   ├── adapter/           → Adapteurs d'infrastructure (REST Controllers, JPA Repositories)
│   │   └── infrastructure/    → Configuration (Security JWT, CORS, Exception Handling)
│   └── Dockerfile             → Multi-stage Maven build (JDK 21)
│
└── docker-compose.yml         → Orchestration Stack Complète (PostgreSQL 16 + Backend + Frontend)
```

---

## 🛠️ Stack Technique

| Composant | Technologie |
|---|---|
| **Frontend** | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, `@base-ui/react`, Framer Motion, Lucide Icons |
| **Backend** | Spring Boot 3.3, Java 21, Spring Security (JWT), Spring Data JPA |
| **Base de données** | PostgreSQL 16 |
| **Design System** | Palette personnalisée (Bleu Marine `#0A1628`, Or `#D4A853`, Blanc Cassé `#F8F6F0`) |
| **Orchestration** | Docker & Docker Compose |

---

## 🚀 Lancement Rapide avec Docker

### 1. Cloner et configurer
```bash
git clone https://github.com/AymanTN1/qanoun-gpt.git
cd qanoun-gpt
cp .env.example .env
```

### 2. Lancer la stack complète
```bash
docker compose up --build -d
```

L'application sera directement accessible aux adresses suivantes :
- 🌐 **Frontend Web App** : [http://localhost:3000](http://localhost:3000)
- ⚙️ **Backend API** : [http://localhost:8080/api/v1](http://localhost:8080/api/v1)
- 🗄️ **Base PostgreSQL** : `localhost:5432` (`qanoun_db`)

---

## 💻 Développement Local

### Frontend
```bash
cd frontend
npm install
npm run dev
```

### Backend (via Docker)
```bash
docker compose up -d postgres backend
```

---

## 📌 Fonctionnalités Implémentées (Étape 1)

- [x] **Architecture Backend Hexagonale** (Domain, Ports, Adapters, Services, DTOs, Security JWT).
- [x] **Design System & Palette Qanoun.ma** (Navy `#0A1628`, Gold `#D4A853`, Cream `#F8F6F0`).
- [x] **Landing Page Complète & Dynamic UX** :
  - **Navbar** réactive avec menu mobile slide-out.
  - **Hero Section** animée avec taglines bilingues et badges de lois marocaines.
  - **Features** (6 cartes avec accents dégradés).
  - **How It Works** (Processus en 3 étapes interconnectées).
  - **Testimonials** (Témoignages réels en Français et Darija).
  - **CTA & Footer** complet avec liens juridiques.
- [x] **Pages SaaS** :
  - **Tarification** (Plans Gratuit / Pro / Enterprise avec toggle Mensuel / Annuel).
  - **FAQ** (Recherche dynamique et filtrage par catégories).
  - **Contact** (Formulaire validé avec protection anti-spam Honeypot).
- [x] **Flux d'Authentification & Espace Dashboard** :
  - Pages **Connexion** et **Inscription** avec indicateur de force de mot de passe.
  - **AuthContext** gérant le jeton JWT et le stockage local.
  - **Dashboard Utilisateur** avec statistiques, composants à venir et historique de consultations.
  - **Page de Gestion de Profil**.
- [x] **Dockerisation & CI Clean Build** : Next.js standalone build vérifié à 100%.

---

## 📜 Licence

Propriétaire — © 2026 Qanoun.ma. Tous droits réservés.
