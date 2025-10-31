// Configurações e bibliotecas
const { Client, LocalAuth } = require('whatsapp-web.js');
const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');
const schedule = require('node-schedule');
const admin = require('firebase-admin'); 

// --- INICIALIZAÇÃO DO FIREBASE ADMIN SDK (Lê a chave da variável de ambiente do Railway) ---
// O JSON.parse converte a string da variável de ambiente de volta para um objeto JavaScript
try {
    const serviceAccountJson = JSON.parse(process.env.FIREBASE_ADMIN_CREDENTIALS);

    admin.initializeApp({
        credential: admin.credential.cert(serviceAccountJson),
    });
    console.log('[Firebase] Admin SDK inicializado com sucesso.');
} catch (e) {
    console.error('[Firebase ERROR] Falha ao inicializar Admin SDK. Verifique a variável FIREBASE_ADMIN_CREDENTIALS. Erro:', e.message);
    // IMPORTANTE: O servidor falhará aqui se a chave for inválida ou estiver faltando.
    // Em ambientes de produção (como o Railway), isto é o comportamento esperado.
    throw new Error("Falha Crítica na Inicialização do Firebase Admin SDK."); 
}

const db = admin.firestore(); 
// --- FIM DA INICIALIZAÇÃO FIREBASE ---


// --- INICIALIZAÇÃO E CONFIGURAÇÃO DO SERVIDOR/BOT ---
require('dotenv').config();
app.use(express.json()); 

// Variáveis Globais de Configuração
const PORT = process.env.PORT || 8080; // O Railway irá fornecer a porta.
const HOST = '0.0.0.0'; // Necessário para hospedar em plataformas cloud.

let clientStatus = 'INICIALIZANDO'; 
const LIMITE_DIARIO_MSGS = 75;
const HORA_INICIO_ATENDIMENTO = 8;
const HORA_FIM_ATENDIMENTO = 20;

// Importa o script principal do roteiro
let roteiroAtual = require('./segment_script.js');


// [ADICIONAR: Rota de LOGIN para o Express]
const { handleLogin } = require('./controllers/authController');
// Rota de API: /api/login (O Railway irá expor este caminho)
app.post('/api/login', handleLogin); 


// --- LÓGICA DO WHATSAPP CLIENT (Simplificada) ---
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
const estaEmHorarioAtendimento = () => {
    const agora = new Date();
    const hora = agora.getHours();
    return hora >= HORA_INICIO_ATENDIMENTO && hora < HORA_FIM_ATENDIMENTO; 
};

// ... (Restante das funções e lógica do bot) ...


// --- INICIALIZAÇÃO DO SERVIDOR EXPRESS (O Railway exige app.listen) ---
app.listen(PORT, HOST, () => {
    console.log(`[Server] 🌐 API Server running on port ${PORT}`);
    console.log("--- BOT ESTÁVEL PARA RAILWAY ---");
});

// --- FIM DA INICIALIZAÇÃO DO SERVIDOR ---
module.exports = { client, LIMITE_DIARIO_MSGS, clientStatus, db };
