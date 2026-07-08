"use strict";
const input = document.querySelector('input');
const preview = document.querySelector('.preview');
function showPreview() {
    if (preview instanceof HTMLHeadingElement) {
        preview.innerText = String(input?.value);
    }
}
input?.addEventListener('input', showPreview);
