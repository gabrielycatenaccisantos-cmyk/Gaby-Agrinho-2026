const produtos = [
    {
        nome: "Laticínios",
        imagem: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=800",
        descricao: "Leite produzido no campo que é transformado em queijo, iogurte, manteiga e outros derivados na cidade."
    },
    {
        nome: "Panificados",
        imagem: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800",
        descricao: "O trigo cultivado no campo é levado para indústrias e padarias onde se transforma em pães, bolos e biscoitos."
    },
    {
        nome: "Embutidos",
        imagem: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=800",
        descricao: "Carnes produzidas na agropecuária que passam por processos industriais para virar linguiça, presunto e salame."
    },
    {
        nome: "Carnes Processadas",
        imagem: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=800",
        descricao: "A carne produzida no campo é preparada, embalada e distribuída por empresas da cidade."
    },
    {
        nome: "Alimentos de Preparo Rápido",
        imagem: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
        descricao: "Macarrão instantâneo, pizzas congeladas e outros alimentos dependem de matérias-primas vindas do campo."
    },
    {
        nome: "Sucos e Bebidas",
        imagem: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=800",
        descricao: "Frutas cultivadas pelos agricultores são transformadas em sucos e bebidas industrializadas."
    }
];

const container = document.getElementById("produtos");

produtos.forEach(produto => {
    container.innerHTML += `
        <div class="card">
            <img src="${produto.imagem}" alt="${produto.nome}">
            <div class="card-content">
                <h3>${produto.nome}</h3>
                <p>${produto.descricao}</p>
                <button onclick="mostrarMensagem('${produto.nome}')">
                    Saiba Mais
                </button>
            </div>
        </div>
    `;
});

function mostrarMensagem(nome){
    alert(`${nome} é um exemplo de como o campo e a cidade trabalham juntos para levar alimentos à população.`);
}