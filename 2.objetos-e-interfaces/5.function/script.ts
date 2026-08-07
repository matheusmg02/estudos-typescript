function somar(a: number, b: number, c?: number) {
  return a + b + (c ? c : 0);
}

somar(3, 4);

const subtrair = (a: number, b: number) => a - b;

subtrair(4, 3);

type Callback = (Event: MouseEvent) => void;

function pintarTela(cor: string) {
  document.body.style.backgroundColor = cor;
}

pintarTela("black");

const btn = document.querySelector('button');

btn?.click(); // não tem retorno

function isString(value: any) {
  if(typeof value === 'string') {
    return true
  }
}

console.log(isString('teste'))
console.log(isString(200))

function abortar(mensagem: string): never {
  throw new Error(mensagem);
}

// abortar("Um erro ocorreu");
// console.log("Tente novamente");

interface Quadrado {
  lado: number;
  perimetro(lado: number): number;
}

function calcular(forma: Quadrado) {
  forma.perimetro(3);
}