const functions = require("firebase-functions");
const express = require("express");
const app = express();

// Importa o controlador com a lógica de login
const {handleLogin} = require("./controllers/authController");

// Middleware para JSON
app.use(express.json());

// Rota de login
app.post("/login", handleLogin);

// Exporta a aplicação Express como função HTTP
exports.api = functions.https.onRequest(app);
