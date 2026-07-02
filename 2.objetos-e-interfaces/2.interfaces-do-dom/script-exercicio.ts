const links = document.querySelectorAll('.link');

// links.forEach((link) => {
//   if(link instanceof HTMLElement) {
//     ativarElemento(link)
//   }
// })

function ativarElemento(elemento: HTMLAnchorElement) {
  elemento.style.color = 'red';
  elemento.style.border = '2px solid red'
}