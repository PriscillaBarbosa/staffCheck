import './style.css';
//importando as funções de outros módulos
import { buscarEquipe } from './data/api.js';
import { atualizarInterface, atualizarOrcamento } from './ui/render.js';

//---Estado Global ---//
let equipeTotal = [];

//--- Função que controla o fluxo ---//
const processarTela = () => {
    //1. separa os grupos
    const disponiveis = equipeTotal.filter(p => p.status === 'available');
    const escalados = equipeTotal.filter(p => p.status === 'assigned');

    //2. o UI desenha na tela
    atualizarInterface(disponiveis, escalados);

    //3. calcula o orçamento 
    const total = escalados.reduce ((acc, item) => acc + item.diaria, 0);

    //manda atualizar o orçamento 
    atualizarOrcamento(total);

};

// --- FUNÇÃO DE AÇÃO --- //
const alterarStatus = (id, novoStatus) => {
    const pessoa = equipeTotal.find(p => p.id === id);
    if (pessoa) {
        pessoa.status = novoStatus;
        processarTela();
    }
};

// --- INICIALIZAÇÃO --- //
const init = async () => {
    //1. buscar os dados da "API" (importada no início do arquivo);
    equipeTotal = await buscarEquipe();
    processarTela();
};

// ---EVENTOS ---//
document.querySelector('main').addEventListener('click', (evento) => {
    const botao = evento.target;

    //se clicar em ADICIONAR
    if (botao.classList.contains('btn-add')) {
        const id = parseInt(botao.dataset.id);
        alterarStatus(id, 'assigned');
    }

    //se clicar em REMOVER
    if (botao.classList.contains('btn-remove')) {
        const id = parseInt(botao.dataset.id);
        alterarStatus(id, 'available');
    };
});

init();

