# ⚽ Bot Fautes & Corners - Backend API

Backend Node.js pour récupérer les statistiques football depuis API-Football sans problèmes CORS.

## 🚀 Déploiement rapide

Suivez le guide : [GUIDE-DEPLOIEMENT.md](./GUIDE-DEPLOIEMENT.md)

## 📡 Endpoints disponibles

### GET /
Statut du serveur

### GET /api/teams/:leagueId
Récupérer toutes les équipes d'une ligue
- Paramètres : `season` (optionnel, défaut: 2024)

### GET /api/statistics/:teamId
Statistiques d'une équipe
- Query : `leagueId`, `season` (requis)

### GET /api/fixtures/:teamId
Derniers matchs d'une équipe
- Query : `leagueId`, `season` (requis), `last` (optionnel, défaut: 5)

### GET /api/fixture-statistics/:fixtureId
Statistiques détaillées d'un match

### GET /api/status
Statut de l'API Football

## 🔧 Configuration

Variable d'environnement requise :
- `API_FOOTBALL_KEY` : Votre clé API-Football

## 📦 Technologies

- Node.js
- Express.js
- CORS
- node-fetch

## 📄 Licence

MIT
