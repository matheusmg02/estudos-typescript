function ceilNumber(n: number): number;
function ceilNumber(n: string): string;
function ceilNumber(n: number| string): number | string {
  if(typeof n === 'number') {
    return Math.ceil(n);
  } else {
    return Math.ceil(Number(n)).toString();
  }
}

console.log(ceilNumber(2.3))
console.log(ceilNumber(2.3))
