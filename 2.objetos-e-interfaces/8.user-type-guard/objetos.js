"use strict";
// async function fetchProduto() {
//   const response = await fetch('https://api.origamid.dev/json/notebook.json');
//   const json = await response.json();
//   handleProduto(json);
// }
// fetchProduto();
// interface Produto {
//   nome: string;
//   preco: number;
// }
// function isProduto(value: unknown): value is Produto {
//   // É necessário verificar se o value existe, e se value é uma array ou objeto. 
//   if (value && typeof value === 'object' && 'nome' in value && 'preco' in value) {
//     return true
//   } else {
//     return false
//   }
// }
// function handleProduto(data: unknown) {
//   if (isProduto(data)) {
//     if(typeof data.nome === 'string') {
//       console.log(data.nome.toLowerCase)
//     }
//   }
// }
