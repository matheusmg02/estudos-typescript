function isNumber(value: string | number) {
  if(typeof value === 'number') {
    return true
  } else {
    return false
  }
}

console.log(isNumber("200"))