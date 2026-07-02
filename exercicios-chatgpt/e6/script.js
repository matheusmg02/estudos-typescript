"use strict";
const btnMais = document.getElementById(".btn-mais");
const btnMenos = document.getElementById(".btn-menos");
const btnReset = document.getElementById(".btn-reset");
const contador = document.querySelector(".contagem");
function increaseNum() {
    if (contador instanceof HTMLParagraphElement) {
        console.log('entrou');
    }
}
btnMais?.addEventListener('click', increaseNum);
