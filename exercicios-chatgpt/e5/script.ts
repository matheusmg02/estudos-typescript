const tarefaInput = document.querySelector('#input');
const button = document.querySelector('.add-button');
const lista = document.querySelector('.task-list');

interface Tarefa {
  id: number;
  descricao: string;
}

const tarefas: Tarefa[] = [];

function addTask() {
  if (tarefaInput instanceof HTMLInputElement && lista instanceof HTMLUListElement) {
    const tarefa: Tarefa = {
      id: Date.now(),
      descricao: String(tarefaInput?.value)
    }

    tarefas.push(tarefa);

    const li = document.createElement('li');
    li.innerText = String(tarefaInput?.value);

    lista?.append(li)
  }
}

button?.addEventListener('click', addTask);