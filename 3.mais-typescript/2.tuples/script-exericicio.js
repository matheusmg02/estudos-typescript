"use strict";
async function fetchVendas() {
    const response = await fetch('https://api.origamid.dev/json/vendas.json');
    const data = await response.json();
    somarVendas(data);
}
function somarVendas(venda) {
    const valorTotal = venda.reduce((currentTotal, venda) => {
        return currentTotal + venda[1];
    }, 0);
    console.log(`R$ ${valorTotal}`);
}
fetchVendas();
