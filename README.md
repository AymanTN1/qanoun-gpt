# Qanoun.ma — قانون.ما

> 🇲🇦 Plateforme LegalTech marocaine — Consultations juridiques automatisées, fiables et sourcées.

## 🏗️ Architecture

```
qanoun-gpt/
├── frontend/    → Next.js 15 + Tailwind CSS v4 + shadcn/ui
├── backend/     → Spring Boot 3.3 (Architecture Hexagonale)
└── docker-compose.yml → PostgreSQL + Backend
```

## 🚀 Quick Start

### Prérequis
- Node.js 20+
- Docker & Docker Compose

### 1. Configuration
```bash
cp .env.example .env
# Modifier les variables dans .env
```

### 2. Backend + Base de données
```bash
docker compose up -d
```

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```

L'application sera accessible sur :
- **Frontend** : http://localhost:3000
- **Backend API** : http://localhost:8080/api/v1
- **PostgreSQL** : localhost:5432

## 📋 Stack Technique

| Couche | Technologie |
|--------|------------|
| Frontend | Next.js 15, React 19, TypeScript, Tailwind CSS v4, shadcn/ui |
| Backend | Spring Boot 3.3, Java 21, Spring Security, JWT |
| Base de données | PostgreSQL 16 |
| Infrastructure | Docker, Docker Compose |

## 📐 Principes Architecturaux

- **Architecture Hexagonale** (Ports & Adapters) pour le backend
- **SOLID** appliqué strictement
- **Mobile-First** pour le frontend
- **Séparation des préoccupations** : Domain ↔ Infrastructure ↔ Présentation

## 📄 Licence

Propriétaire — © 2026 Qanoun.ma
