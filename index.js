const functions = require("firebase-functions");
const express = require('express');
const app = express();
// Importa o teu controlador (que contém a lógica de login)
const {handleLogin} = require('./controllers/authController'); 

// Middleware para JSON
app.use(express.json());

// A tua rota de LOGIN
// A rota será exposta como: /api/login
app.post('/login', handleLogin); 

// Exporta a aplicação Express como uma função HTTP
// Este exports.api faz com que todas as rotas (incluindo /login) sejam servidas
