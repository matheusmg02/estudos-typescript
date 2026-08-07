// function extractText<T extends HTMLElement>(el: T) {
//   return {
//     texto: el.innerText,
//     el,
//   }
// }

// const link = document.querySelector('a');

// if(link) {
//   console.log(extractText(link))
// }

// function $<T extends Element>(seletor: string): T | null {
//   return document.querySelector(seletor);
// }

// const a = $<HTMLAnchorElement>('a');

// const link = document.querySelector<HTMLVideoElement>('.link'); // não garante que é um HTMLVideoELement

// if(link instanceof HTMLVideoElement) {
//   link?.volume;
// }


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
  console.log(notebook);
}

console.log(handleData());