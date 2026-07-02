"use strict";
const tarefaInput = document.querySelector('#input');
const button = document.querySelector('.add-button');
const lista = document.querySelector('.task-list');
const tarefas = [];
function addTask() {
    if (tarefaInput instanceof HTMLInputElement && lista instanceof HTMLUListElement) {
        const tarefa = {
            id: Date.now(),
            descricao: String(tarefaInput?.value)
        };
        tarefas.push(tarefa);
        const li = document.createElement('li');
        li.innerText = String(tarefaInput?.value);
        lista?.append(li);
    }
}
button?.addEventListener('click', addTask);
