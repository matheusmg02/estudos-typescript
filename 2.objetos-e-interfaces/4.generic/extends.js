"use strict";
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
async function getData(url) {
    const response = await fetch(url);
    return await response.json();
}
async function handleData() {
    const notebook = await getData('https://api.origamid.dev/json/notebook.json');
    console.log(notebook);
}
console.log(handleData());
