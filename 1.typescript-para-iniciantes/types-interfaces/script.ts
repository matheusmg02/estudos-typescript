interface Produto {
  nome: string;
  preco: number;
  teclado: boolean;
}

function preencherDados(dados: Produto) {
  document.body.innerHTML += `
    <div>
      <h2>${dados.nome}</h2>
      <p>R$ ${dados.preco}</p>
      <p>Inclui teclado: ${dados.teclado ? 'sim' : 'não'}</p>
    </div>
  `
}

const computador: Produto = {
  nome: "Computador",
  preco: 2000,
  teclado: true
}

preencherDados({
  nome: "Computador",
  preco: 2000,
  teclado: true
});

preencherDados({
  nome: "Notebook",
  preco: 2500,
  teclado: false
}); 

type Categorias = 'design' | 'codigo' | 'descod';

function pintarCategoria(categoria: Categorias) {
  if(categoria === "design")
  console.log(categoria)
}
