# 🚀 Guide de Déploiement - Bot Fautes & Corners

## 📋 Ce que vous avez besoin :

1. ✅ Votre clé API-Football (de https://dashboard.api-football.com)
2. ✅ Un compte GitHub (gratuit - https://github.com/signup)
3. ✅ Un compte Vercel (gratuit - https://vercel.com/signup)

**Temps estimé : 10-15 minutes**

---

## 🎯 ÉTAPE 1 : Créer un compte GitHub (si vous n'en avez pas)

1. Allez sur https://github.com/signup
2. Créez votre compte avec un email
3. Validez votre email

---

## 🎯 ÉTAPE 2 : Créer un nouveau dépôt (repository)

1. Une fois connecté sur GitHub, cliquez sur le **"+"** en haut à droite
2. Cliquez sur **"New repository"**
3. Nommez-le : `bot-fautes-corners-backend`
4. Sélectionnez **"Public"**
5. Cochez **"Add a README file"**
6. Cliquez sur **"Create repository"**

---

## 🎯 ÉTAPE 3 : Ajouter les fichiers du backend

1. Dans votre dépôt, cliquez sur **"Add file"** → **"Upload files"**
2. Glissez-déposez ces 3 fichiers :
   - `server.js`
   - `package.json`
   - `vercel.json`
3. En bas de la page, cliquez sur **"Commit changes"**

---

## 🎯 ÉTAPE 4 : Déployer sur Vercel

1. Allez sur https://vercel.com/signup
2. Cliquez sur **"Continue with GitHub"**
3. Autorisez Vercel à accéder à GitHub
4. Sur le tableau de bord Vercel, cliquez sur **"Add New..."** → **"Project"**
5. Sélectionnez votre repository `bot-fautes-corners-backend`
6. Cliquez sur **"Import"**

### ⚙️ Configuration importante :

Avant de déployer, ajoutez votre clé API :

1. Dans la section **"Environment Variables"**, ajoutez :
   - **Name** : `API_FOOTBALL_KEY`
   - **Value** : `VOTRE_CLE_API_ICI` (collez votre vraie clé)
   
2. Cliquez sur **"Deploy"**

**⏳ Attendez 1-2 minutes...**

---

## ✅ ÉTAPE 5 : Récupérer l'URL de votre API

Une fois le déploiement terminé :

1. Vercel vous montrera une URL comme : `https://bot-fautes-corners-backend.vercel.app`
2. **COPIEZ CETTE URL** - vous en aurez besoin !
3. Testez-la en visitant : `https://votre-url.vercel.app/api/status`
   - Vous devriez voir un JSON avec le statut de l'API

---

## 🎯 ÉTAPE 6 : Utiliser l'application web

Maintenant je vais créer l'application web qui utilise VOTRE backend !

**Je vais créer un nouveau fichier HTML qui se connecte à votre backend.**

Vous aurez juste à :
1. Télécharger le fichier HTML
2. Modifier une ligne pour ajouter l'URL de votre backend
3. Ouvrir le fichier dans votre navigateur

---

## 🆘 En cas de problème

### Erreur "API_FOOTBALL_KEY is not defined"
→ Vous avez oublié d'ajouter la variable d'environnement dans Vercel
→ Solution : Allez dans Settings → Environment Variables → Ajoutez la clé

### Erreur 401 ou 403
→ Votre clé API est invalide ou expirée
→ Solution : Vérifiez votre clé sur https://dashboard.api-football.com

### L'API ne répond pas
→ Vérifiez que le déploiement Vercel a réussi
→ Visitez l'URL directement dans votre navigateur

---

## 📊 Limites du plan gratuit

- **Vercel** : Illimité pour usage personnel
- **API-Football** : 100 requêtes/jour

---

## ✨ Prochaine étape

Une fois votre backend déployé, dites-moi votre URL Vercel et je vais créer l'application web configurée pour l'utiliser ! 🚀
