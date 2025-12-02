# Base de Conhecimento Bíblico
![alt text](image.png)
Este projeto é uma **Base de Conhecimento Bíblico**, uma aplicação web de front-end simples e interativa. Ele exibe informações sobre diversos personagens da Bíblia em um formato de cards, carregando os dados dinamicamente a partir de um arquivo JSON. A interface inclui uma funcionalidade de busca em tempo real que permite aos usuários filtrar e encontrar personagens facilmente pelo nome, oferecendo uma forma rápida e visual de explorar figuras bíblicas.

## 🚀 Funcionalidades

- **Visualização em Cards:** Todos os personagens são exibidos em um layout de cards, facilitando a leitura e a navegação.
- **Busca Dinâmica:** Um campo de busca permite filtrar os personagens em tempo real pelo nome.
- **Informações Detalhadas:** Cada card contém uma descrição, imagem, datas de nascimento/morte e um link "Leia mais" para uma pesquisa no Google.
- **Carregamento de Dados Externo:** As informações dos personagens são carregadas a partir de um arquivo `data.json`, tornando o projeto fácil de atualizar e manter.

## 📸 Screenshot

 
*(Sugestão: Substitua o link acima por uma captura de tela real do seu projeto)*

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Para a estrutura da página.
- **CSS3:** Para a estilização dos componentes (assumindo o uso de `style.css`).
- **JavaScript (Vanilla):** Para a lógica de busca, carregamento de dados e renderização dinâmica dos cards.

## 📂 Estrutura do Projeto

```
Base-de-conhecimento/
├── 📄 index.html       # Arquivo principal da estrutura HTML
├── 📄 style.css        # Folha de estilos para a página
├── 📄 script.js        # Lógica de busca e renderização dos cards
├── 📄 data.json        # Banco de dados com as informações dos personagens
└── 📁 images/          # Pasta contendo as imagens dos personagens
```

## ⚙️ Como Executar Localmente

1.  **Clone o repositório** (ou simplesmente baixe os arquivos para uma pasta em seu computador).
2.  **Abra o arquivo `index.html`** em seu navegador de preferência (como Google Chrome, Firefox, etc.).
3.  Pronto! A página será carregada com todos os personagens e a funcionalidade de busca estará ativa.

## 🤝 Como Contribuir

Contribuir para esta base de conhecimento é muito fácil!

1.  **Adicione uma imagem:** Coloque uma nova imagem do personagem na pasta `/images`.
2.  **Atualize o `data.json`:** Abra o arquivo `data.json` e adicione um novo objeto ao final da lista, seguindo o padrão existente:

    ```json
    {
      "nome": "Nome do Personagem",
      "descricao": "Uma breve descrição sobre a vida e os feitos do personagem.",
      "link": "https://www.google.com/search?q=...",
      "imagem": "images/nome-da-imagem.jpg",
      "nascimento": "Data ou século",
      "morte": "Data ou século",
      "vida": "Tempo de vida"
    }
    ```
3.  Salve o arquivo e atualize a página `index.html` no seu navegador para ver o novo card.