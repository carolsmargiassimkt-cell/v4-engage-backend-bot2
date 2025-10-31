require('dotenv').config({ path: '/root/.env' });
const jwt = require('jsonwebtoken');
const { initializeApp } = require("firebase/app");
const { getAuth, signInWithEmailAndPassword } = require("firebase/auth");

// Configuração do Firebase usando as chaves públicas que forneceste
const firebaseConfig = {
    apiKey: "AIzaSyC18DyIzlx8XZkoncifMD3DxrUBBM9LWSA",
    authDomain: "meubotbdr.firebaseapp.com",
    projectId: "meubotbdr",
    storageBucket: "meubotbdr.firebasestorage.app",
    messagingSenderId: "279247153757",
    appId: "1:279247153757:web:117258703b6f607ffc3bb4",
    measurementId: "G-ZQZPCE6R5B"
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const JWT_SECRET = process.env.JWT_SECRET || 'SEGREDO_PADRAO_SE_FALTAR_NO_ENV';

async function handleLogin(req, res) {
    const { email, password } = req.body;

    try {
        // Tenta fazer login com E-mail e Senha da Firebase
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Gera um token JWT para a sessão da aplicação
        const token = jwt.sign({ email: user.email, uid: user.uid }, JWT_SECRET, { expiresIn: '1h' });

        // SUCESSO! DEVOLVEMOS 200 (OK)
        return res.status(200).json({
            message: 'Login OK com Firebase',
            token: token,
            // A estrutura que o teu frontend Next.js espera:
            user: {
                email: user.email,
                username: user.displayName || user.email, // Usa o nome de exibição ou o e-mail
            }
        });
    } catch (error) {
        // FALHA! DEVOLVE 401
        console.error("Erro de Autenticação Firebase:", error.code, error.message);
        res.status(401).json({ error: 'Credenciais inválidas ou erro no servidor.' });
    }
}

module.exports = { handleLogin };
