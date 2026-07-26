# mongoose-security-auth

API REST sécurisée construite avec Node.js, TypeScript, Express et MongoDB (Mongoose).

## Fonctionnalités
- Inscription (`POST /api/users/register`) avec validations (email/password requis, password ≥ 6 caractères, email unique)
- Hachage automatique des mots de passe avec bcrypt (hook `pre('save')`)
- Connexion (`POST /api/users/login`) avec vérification via `bcrypt.compare()`
- Génération de token JWT à la connexion
- Route protégée (`GET /api/users/me`) via un Auth Middleware qui vérifie le token

## Stack technique
- Node.js + TypeScript
- Express 5
- MongoDB Atlas + Mongoose
- bcrypt, jsonwebtoken

## Architecture
Model / Controller / Routes / Middleware
