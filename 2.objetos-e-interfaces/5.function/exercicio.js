"use strict";
function ceilNumber(n) {
    if (typeof n === 'number') {
        return Math.ceil(n);
    }
    else {
        return Math.ceil(Number(n)).toString();
    }
}
console.log(ceilNumber(2.3));
console.log(ceilNumber(2.3));
