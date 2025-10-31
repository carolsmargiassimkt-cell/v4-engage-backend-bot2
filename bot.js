// Configurações e bibliotecas
const { Client, LocalAuth } = require('whatsapp-web.js');
const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');
const schedule = require('node-schedule');
const admin = require('firebase-admin'); 

// --- INICIALIZAÇÃO DO FIREBASE ADMIN SDK (Com caminho corrigido para a chave) ---
const serviceAccount = require('/root/v4-engage-backend/meubotbdr-881ab654d6fc.json'); 

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore(); 
// --- FIM DA INICIALIZAÇÃO FIREBASE ---


// --- INICIALIZAÇÃO E CONFIGURAÇÃO DO SERVIDOR/BOT ---
require('dotenv').config();
app.use(express.json()); // Adiciona o middleware JSON para o Express

// Variáveis Globais de Configuração
const PORT = process.env.PORT || 8080;
const HOST = process.env.HOST || '0.0.0.0';

let clientStatus = 'INICIALIZANDO'; 
const LIMITE_DIARIO_MSGS = 75;
const HORA_INICIO_ATENDIMENTO = 8;
const HORA_FIM_ATENDIMENTO = 20;

// Variáveis de Controle
const LEADS_HISTORICO = {};
const CHAT_STATUS = {}; 

// Importa o script principal do roteiro (segment_script.js)
let roteiroAtual = require('./segment_script.js');

// [ADICIONAR: Rota de LOGIN para o Express]
const { handleLogin } = require('./controllers/authController');
app.post('/api/login', handleLogin); // O Railway vai receber esta rota!

// --- LÓGICA DO WHATSAPP CLIENT (Simplificada para Início) ---
const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: {
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    }
});
client.on('qr', (qr) => { console.log('[WhatsApp] QR CODE Recebido.'); });
client.on('ready', () => { console.log('[WhatsApp] Cliente está pronto!'); clientStatus = 'READY'; });
client.on('auth_failure', (msg) => { console.error('[WhatsApp Init] Falha na Autenticação:', msg); });
client.initialize(); 
// --- FIM DA INICIALIZAÇÃO DO WHATSAPP CLIENT ---


// --- LÓGICA DE CONTROLE DE HORÁRIO E LIMITE ---
// (As funções de estaEmHorarioAtendimento e delayRandomico ficam aqui)
// ... (Lógica de mensagem) ...

// --- INICIALIZAÇÃO DO SERVIDOR EXPRESS (O Railway exige app.listen) ---
app.listen(PORT, HOST, () => {
    console.log(`[Server] 🌐 API Server running at http://localhost:${PORT}`);
    console.log("--- BOT ESTÁVEL PARA RAILWAY ---");
});

// --- FIM DA INICIALIZAÇÃO DO SERVIDOR ---
module.exports = { client, LEADS_HISTORICO, clientStatus };
