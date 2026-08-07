"use strict";
function ceilNumber(value) {
    if (typeof value === 'number') {
        return Math.ceil(value);
    }
    else {
        return String(Math.ceil(Number(value)));
    }
}
console.log(ceilNumber(10.1));
console.log(ceilNumber('10.1'));
