async function fetchCursos() {
  const response = await fetch('https://api.origamid.dev/json/cursos.json');
  const json = await response.json();
  handleCurso(json);
}
fetchCursos();

interface Curso {
  nome: string;
  horas: number;
  gratuito: boolean;
  tags: string[];
  idAulas: number[];
  nivel: "iniciante" | "avançado";
}

function isCurso(curso: unknown): curso is Curso {
  if(curso && typeof curso === 'object' && 'nome' in curso && 'horas' in curso && 'tags' in curso) {
    return true
  } else {
    return false
  }
}

function handleCurso(data: unknown) {
  if(Array.isArray(data)) {
    data.filter(isCurso).forEach((item) => {
      document.body.innerHTML += `
        <div>
          <h2>${item.nome}</h2>
          <p>Horas: ${item.horas}</p>
          <p>Tags: ${item.tags.join(', ')}</p>
        </div>
      `
    })
  }
}