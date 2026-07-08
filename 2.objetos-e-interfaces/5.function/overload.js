"use strict";
function normalizar(valor) {
    if (typeof valor === 'string') {
        return valor.trim().toLowerCase();
    }
    else {
        return valor.map(item => item.trim().toLowerCase());
    }
}
console.log(normalizar("  Produto  "));
console.log(normalizar(['Banana', 'Uva']));
function $(seletor) {
    return document.querySelector(seletor);
}
$('a');
$('video')?.volume;
$('.item');
