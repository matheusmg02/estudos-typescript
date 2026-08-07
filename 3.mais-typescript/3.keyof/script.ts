// interface Produto {
//   nome: string;
//   preco: number;
//   novo: boolean;
// }

// let chave: keyof Produto; // infere que vai ser uma das chaves da interface Produto 

// function coordenadas(x: number, y: number) {
//   return { x, y };
// }

// let coord = typeof coordenadas;

interface Elementos {
  a: HTMLAnchorElement;
  video: HTMLVideoElement;
  div: HTMLElement;
  body: HTMLBodyElement;
  audio: HTMLAudioElement;
}

function selecionar<Chave extends keyof Elementos>(seletor: Chave): Elementos[Chave] | null {
  return document.querySelector(seletor)
}

selecionar('video')