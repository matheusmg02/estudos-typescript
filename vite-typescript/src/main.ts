import _ from "lodash";
import Clipboard from "clipboard";

const button = new Clipboard('button');

function handleCopy(event: Clipboard.Event) {
  console.log(event.clearSelection)
}

button.on('success', handleCopy);

interface Produto {
  nome: string;
}

const livro: Produto = {
  nome: 'o senhor dos anéis'
}

console.log(_.difference([1, 45], [2, 1, 3]))