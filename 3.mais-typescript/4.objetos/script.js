"use strict";
const produto1 = {
    nome: "Notebook",
    quantidade: 10,
    cor: "azul",
};
const produto2 = {
    nome: "Geladeira",
    quantidade: 10,
    freezer: true,
};
const servico1 = {
    nome: "Instalação",
};
function mostrarQuantidade(produto) {
    console.log(produto.quantidade + 20);
}
mostrarQuantidade(produto1);
mostrarQuantidade(produto1);
// mostrarQuantidade(servico1)
function mostrarQuantidadePartial(produto) {
    if (produto.quantidade) {
        console.log(produto.quantidade + 20);
    }
}
mostrarQuantidadePartial(produto1);
mostrarQuantidadePartial(produto2);
mostrarQuantidadePartial({});
const artigo = {
    titulo: "Como aprender HTML",
    visualizacoes: 3000,
    tags: ["HTML", "Front-End"],
    autor: "André",
};
artigo.autor;
artigo.descricao;
function mostrarTitulo(obj) {
    if ('titulo' in obj) {
        console.log(obj.titulo);
    }
}
