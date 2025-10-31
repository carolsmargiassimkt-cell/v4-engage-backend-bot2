const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');

// 💡 NOVO: Importa o controller de agenda que usa o Firebase
const { salvarAgendamento, obterAgendamento } = require('./controllers/agendaController'); 

const app = express();
app.use(cors());
app.use(express.json());

// 🔹 rota de login simples (qualquer senha, só confere o e-mail)
app.post('/api/login', async (req, res) => {    const { idToken } = req.body;         return res.status(400).json({ error: 'Token de autenticação é obrigatório.' });    }    try {        const decodedToken = await admin.auth().verifyIdToken(idToken);        const email = decodedToken.email;        const allowedEmails = [            'anacarolina@v4company.com', 'gustavo.americo@v4company.com', 'leandra.mokarzel@v4company.com'         ];            return res.status(403).json({ error: 'Acesso negado. E-mail não autorizado.' });        }        res.json({             message: 'Login com Google bem-sucedido!',             user: { uid: decodedToken.uid, email: email }         });    } catch (error) {        console.error("Erro na verificação do token Firebase:", error);        res.status(401).json({ error: 'Token inválido ou expirado.' });    }});
  if (!email) return res.status(400).json({ error: 'E-mail é obrigatório.' });

  const token = jwt.sign({ email }, 'chave-secreta', { expiresIn: '1h' });
  return res.json({ token });
});

// 🔹 rota protegida de teste
app.get('/api/protegida', (req, res) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: 'Sem token' });

  const token = auth.split(' ')[1];
  try {
    const decoded = jwt.verify(token, 'chave-secreta');
    res.json({ message: 'Acesso autorizado', user: decoded });
  } catch {
    res.status(401).json({ error: 'Token inválido' });
  }
});

// 💡 NOVA ROTA: Rota para AGENDAR um serviço (exemplo de uso do Firebase)
app.post('/api/agendar', async (req, res) => {
    const { clienteId, dataHora } = req.body;

    if (!clienteId || !dataHora) {
        return res.status(400).json({ error: 'clienteId e dataHora são obrigatórios.' });
    }

    // Chama a função que salva no Firebase (agora seguro contra crashes)
    const resultado = await salvarAgendamento(clienteId, dataHora);
    
    if (resultado.success) {
        res.json({ message: 'Agendamento salvo com sucesso no Firebase!', data: resultado.message });
    } else {
        res.status(500).json({ error: 'Falha ao salvar agendamento.', details: resultado.message });
    }
});


// 💡 NOVA ROTA: Rota para CONSULTAR o agendamento de um cliente
app.get('/api/agendamento/:clienteId', async (req, res) => {
    const { clienteId } = req.params;

    const resultado = await obterAgendamento(clienteId);

    if (resultado.success) {
        res.json({ agendamento: resultado.agendamento });
    } else {
        res.status(404).json({ error: 'Agendamento não encontrado.' });
    }
});


// 🔹 inicia servidor
app.listen(8081, () => console.log('Servidor rodando na porta 8081'));
