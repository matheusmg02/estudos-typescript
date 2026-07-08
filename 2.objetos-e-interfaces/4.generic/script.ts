// function retorno<variavel>(a: variavel): variavel {
//   return a;
// }

// console.log(retorno('A Game'));
// console.log(retorno(200));
// console.log(retorno(true));

// const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9];
// const frutas = ['banana', 'pera', 'uva', 'laranja', 'limao', 'maçã'];

// function firstFive<T>(lista: T[]): T[] {
//   return lista.slice(0, 5);
// }

// console.log(firstFive(numeros));
// console.log(firstFive(frutas).map(item => item));

// function notNull<T>(arg: T) {
//   if(arg !== null) {
//     return arg
//   } else {
//     return null
//   }
// }

// notNull('André')?.toLowerCase();
// notNull(200)?.toFixed;

// function tipoDado<T>(a: T): {dado:T, tipo: string} {
//   const resultado = {
//     dado: a,
//     tipo: typeof a,
//   };
//   console.log(resultado);
//   return resultado;
// }

// tipoDado('a').tipo;

// function extractText<T extends HTMLElement>(el: T) {
//   return {
//     texto: el.innerText,
//     el,
//   }
// }

// const link = document.querySelector('a');

// if(link) {
//   console.log(extractText(link).el.href);
// }

// document.querySelector

// function $<Tipo extends Element>(selector: string): Tipo | null {
//   return document.querySelector(selector);
// }

// const link = $<HTMLAnchorElement>("a");

const link = document.querySelector<HTMLVideoElement>('.link');

if(link instanceof HTMLVideoElement) {
  link?.volume;
}

async function getData<T>(url: string): Promise<T> {
  const response = await fetch(url);
  return await response.json();
}

interface Notebook {
  nome: string;
  preco: number;
}

async function handleData() {
  const notebook = await getData<Notebook>('https://api.origamid.dev/json/notebook.json');
  console.log(notebook)
}

handleData();