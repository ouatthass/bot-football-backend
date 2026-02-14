// server.js - Backend pour Bot Fautes & Corners
const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Configuration API-Football
const API_BASE_URL = 'https://v3.football.api-sports.io';
const API_KEY = process.env.API_FOOTBALL_KEY; // Clé API depuis variable d'environnement

// Route de test
app.get('/', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Bot Fautes & Corners API Server',
    version: '1.0.0'
  });
});

// Route pour récupérer les équipes d'une ligue
app.get('/api/teams/:leagueId', async (req, res) => {
  const { leagueId } = req.params;
  const season = req.query.season || 2024;

  try {
    const response = await fetch(
      `${API_BASE_URL}/teams?league=${leagueId}&season=${season}`,
      {
        method: 'GET',
        headers: {
          'x-apisports-key': API_KEY
        }
      }
    );

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching teams:', error);
    res.status(500).json({ 
      error: 'Erreur lors de la récupération des équipes',
      details: error.message 
    });
  }
});

// Route pour récupérer les statistiques d'une équipe
app.get('/api/statistics/:teamId', async (req, res) => {
  const { teamId } = req.params;
  const { leagueId, season } = req.query;

  if (!leagueId || !season) {
    return res.status(400).json({ 
      error: 'leagueId et season sont requis' 
    });
  }

  try {
    const response = await fetch(
      `${API_BASE_URL}/teams/statistics?league=${leagueId}&season=${season}&team=${teamId}`,
      {
        method: 'GET',
        headers: {
          'x-apisports-key': API_KEY
        }
      }
    );

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching statistics:', error);
    res.status(500).json({ 
      error: 'Erreur lors de la récupération des statistiques',
      details: error.message 
    });
  }
});

// Route pour récupérer les derniers matchs d'une équipe
app.get('/api/fixtures/:teamId', async (req, res) => {
  const { teamId } = req.params;
  const { leagueId, season, last } = req.query;

  if (!leagueId || !season) {
    return res.status(400).json({ 
      error: 'leagueId et season sont requis' 
    });
  }

  try {
    const response = await fetch(
      `${API_BASE_URL}/fixtures?league=${leagueId}&season=${season}&team=${teamId}&last=${last || 5}`,
      {
        method: 'GET',
        headers: {
          'x-apisports-key': API_KEY
        }
      }
    );

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching fixtures:', error);
    res.status(500).json({ 
      error: 'Erreur lors de la récupération des matchs',
      details: error.message 
    });
  }
});

// Route pour récupérer les statistiques d'un match spécifique
app.get('/api/fixture-statistics/:fixtureId', async (req, res) => {
  const { fixtureId } = req.params;

  try {
    const response = await fetch(
      `${API_BASE_URL}/fixtures/statistics?fixture=${fixtureId}`,
      {
        method: 'GET',
        headers: {
          'x-apisports-key': API_KEY
        }
      }
    );

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error fetching fixture statistics:', error);
    res.status(500).json({ 
      error: 'Erreur lors de la récupération des statistiques du match',
      details: error.message 
    });
  }
});

// Route pour vérifier le statut de l'API
app.get('/api/status', async (req, res) => {
  try {
    const response = await fetch(`${API_BASE_URL}/status`, {
      method: 'GET',
      headers: {
        'x-apisports-key': API_KEY
      }
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error('Error checking API status:', error);
    res.status(500).json({ 
      error: 'Erreur lors de la vérification du statut de l\'API',
      details: error.message 
    });
  }
});

// Gestion des erreurs 404
app.use((req, res) => {
  res.status(404).json({ error: 'Route non trouvée' });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur le port ${PORT}`);
  console.log(`📊 API Football Backend ready!`);
  if (!API_KEY) {
    console.warn('⚠️  ATTENTION: API_FOOTBALL_KEY n\'est pas définie!');
  }
});

module.exports = app;
