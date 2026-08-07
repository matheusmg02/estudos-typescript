function ceilNumber(value: number): number;
function ceilNumber(value: string): string;
function ceilNumber(value: number | string): number | string {
  if(typeof value === 'number') {
    return Math.ceil(value);
  } else {
    return String(Math.ceil(Number(value)))
  }
}

console.log(ceilNumber(10.1))
console.log(ceilNumber('10.1'))
