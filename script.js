const cardContainer = document.querySelector(".card-container");
const inputBusca = document.querySelector("#input-busca");
const botaoBusca = document.querySelector("#botao-busca");

let dados = [];

// Função para carregar os dados do JSON e renderizar os cards iniciais
async function carregarDados() {
    try {
        const resposta = await fetch("data.json");
        dados = await resposta.json();
        // Renderiza apenas o card inicial "Heróes da Biblia" ao carregar a página
        const cardInicial = dados.filter(item => item.nome === "Heróes da Biblia");
        renderizarCards(cardInicial);
    } catch (error) {
        console.error("Erro ao carregar os dados:", error);
        cardContainer.innerHTML = "<p>Não foi possível carregar os dados. Tente novamente mais tarde.</p>";
    }
}

// Função para renderizar os cards na tela
function renderizarCards(items) {
    // Limpa o container antes de adicionar novos cards
    cardContainer.innerHTML = "";

    if (items.length === 0) {
        cardContainer.innerHTML = "<p>Nenhum resultado encontrado.</p>";
        return;
    }

    for (const item of items) {
        const article = document.createElement("article");
        article.classList.add("card");

        let infoVida = '';
        if (item.nascimento) {
            infoVida = `
                <div class="card-info-vida">
                    <p><strong>Nascimento:</strong> ${item.nascimento}</p>
                    <p><strong>Morte:</strong> ${item.morte}</p>
                    <p><strong>Tempo de vida:</strong> ${item.vida}</p>
                </div>
            `;
        }

        article.innerHTML = `
            <h2>${item.nome}</h2>
            <img src="${item.imagem}" alt="Imagem sobre ${item.nome}" class="card-imagem">
            ${infoVida}
            <p>${item.descricao}</p>
            <a href="${item.link}" target="_blank">Leia mais</a>
        `;
        cardContainer.appendChild(article);
    }
}

// Função para remover acentos de uma string
function removerAcentos(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

// Função para filtrar os dados com base no termo de busca
function buscar() {
    // Normaliza o termo de busca: remove acentos e converte para minúsculas
    const termoBusca = removerAcentos(inputBusca.value.toLowerCase().trim());

    // Se a busca estiver vazia, mostra apenas o card inicial
    if (termoBusca === "") {
        const cardInicial = dados.filter(item => item.nome === "Heróes da Biblia");
        renderizarCards(cardInicial);
    } else {
        // Caso contrário, filtra todos os dados (exceto o card principal)
        const resultados = dados.filter(item => {
            // Normaliza o nome do item para a comparação
            const nomeItem = removerAcentos(item.nome.toLowerCase());
            // Não inclui o card "Heróes da Biblia" nos resultados da busca
            return nomeItem !== "heróes da biblia" && nomeItem.includes(termoBusca);
        });
        renderizarCards(resultados);
    }
}

// Adiciona os event listeners para o botão e para a tecla Enter no input
botaoBusca.addEventListener("click", buscar);
inputBusca.addEventListener("keyup", (event) => {
    if (event.key === "Enter") {
        buscar();
    }
});

// Carrega os dados assim que a página é carregada
document.addEventListener("DOMContentLoaded", carregarDados);