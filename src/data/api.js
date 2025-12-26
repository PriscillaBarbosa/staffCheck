export async function buscarEquipe() {
    try {
        const response = await fetch('/team.json');
        if (!response.ok)
            throw new Error('Erro ao carregar JSON');
            return await response.json();
    } catch (erro) {
        console.error("Erro ao buscar equipe:", erro);
        return []; // Retorna a lista vazia se der erro
    }
}