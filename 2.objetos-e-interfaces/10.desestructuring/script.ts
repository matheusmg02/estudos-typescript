const { body }: { body: HTMLElement } = document;

interface Produto {
  nome: string;
  preco?: number;
}

function handleData({ nome, preco }: Produto) {
  nome.includes("book");
  preco?.toFixed();
}

handleData({
  nome: "Notebook",
  preco: 2300,
});

// function handleClick({
//   currentTarget,
//   pageX
// }: {
//   currentTarget: EventTarget | null;
//   pageX: number;
// }) {
//   if(currentTarget instanceof HTMLElement) {
//     currentTarget.innerHTML = `<h1>Mouse click em x: ${pageX}</h1>`
//   }
// }

function handleClick({ currentTarget }: {currentTarget: EventTarget | null}) {
  if (currentTarget instanceof HTMLElement) {
    currentTarget.innerHTML = `<h1>Mouse click em x: 1</h1>`;
  }
}

document.documentElement.addEventListener("click", handleClick);
document.documentElement.addEventListener("touchstart", handleClick);

function comparar(tipo: 'menor' | 'maior', ...numeros: number[]) {
  if(tipo === "menor") {
    return Math.min(...numeros)
  }
  if(tipo === 'maior') {
    return Math.max(...numeros);
  }
}

comparar('menor', 3, 4, 5, 6, 7, 10, 30, 1);