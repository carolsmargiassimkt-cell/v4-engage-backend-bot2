// Importa o módulo de conexão com o Firebase
const admin = require('../firebase'); 
const db = admin.firestore(); // Usamos Firestore para a agenda

// 1. Função para SALVAR um novo agendamento
exports.salvarAgendamento = async (clienteId, dataHora) => {
    try {
        const agendamentoData = {
            clienteId: clienteId,
            dataHora: new Date(dataHora), // Garante que é um objeto Data
            status: 'pendente',
            criadoEm: admin.firestore.FieldValue.serverTimestamp()
        };

        // Salva na coleção 'agendamentos' com o ID do cliente como chave
        await db.collection('agendamentos').doc(clienteId).set(agendamentoData);
        console.log(`Agendamento para ${clienteId} salvo no Firebase.`);
        return { success: true, message: 'Agendamento salvo.' };
    } catch (error) {
        console.error("Erro ao salvar agendamento:", error);
        return { success: false, message: 'Erro ao salvar agendamento.' };
    }
};

// 2. Função para OBTER a agenda de um cliente
exports.obterAgendamento = async (clienteId) => {
    try {
        const doc = await db.collection('agendamentos').doc(clienteId).get();
        if (doc.exists) {
            return { success: true, agendamento: doc.data() };
        } else {
            return { success: false, message: 'Agendamento não encontrado.' };
        }
    } catch (error) {
        console.error("Erro ao obter agendamento:", error);
        return { success: false, message: 'Erro ao obter agendamento.' };
    }
};
