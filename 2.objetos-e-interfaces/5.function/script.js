"use strict";
function somar(a, b, c) {
    return a + b + (c ? c : 0);
}
somar(3, 4, 6);
const subtrair = (a, b) => a - b;
subtrair(4, 3);
function pintarTela(cor) {
    document.body.style.backgroundColor = cor;
}
// if(pintarTela("black")) {
//   console.log("Pintou a tela")
// } else {
//   console.log("Não pintou")
// }
console.log(pintarTela("black"));
const btn = document.querySelector('button');
btn?.click();
function isString(value) {
    if (typeof value === 'string') {
        return true;
    }
}
console.log(isString("teste"));
console.log(isString(200));
function abortar(mensagem) {
    throw new Error(mensagem);
}
function calcular(forma) {
    forma.perimetro(3);
}
