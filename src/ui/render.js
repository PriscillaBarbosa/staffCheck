//Elementos do DOM (seletores)
const areaDisponiveis = document.getElementById('lista-disponiveis');
const areaEscalados = document.getElementById('lista-escalados');
const displayTotal = document.getElementById('total-custo');

//Função auxiliar para criar o HTML de um cartão (evita repetição)
const criarCardHTML = (pessoa, tipoBotao) => {
    const textoBotao = tipoBotao === 'add' ? 'Escalar' : 'Remover';
    const classeBotao = tipoBotao === 'add' ? 'btn-add' : 'btn-remove';
    return `
        <div class="card-staff">
            <div>
                <h3>${pessoa.name}</h3>
                <span class="role">${pessoa.role}</span>
            </div>
            <button class="${classeBotao}" data-id="${pessoa.id}">
                ${textoBotao}
            </button>
        </div> `;
};

//Função principal de renderização 
export function atualizarInterface(disponiveis, escalados) {
    // 1. Desenha a coluna da esquerda
    areaDisponiveis.innerHTML = disponiveis.map(p => criarCardHTML(p, 'add')).join('');

    // 2. Desenha a coluna da direita
    areaEscalados.innerHTML = escalados.map(p => criarCardHTML(p, 'remove')).join('');
}

//Função para atualizarapenas o valor financeiro 
export function atualizarOrcamento(valor) {
    displayTotal.innerHTML = new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(valor);
}