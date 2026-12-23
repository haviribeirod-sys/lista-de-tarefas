const formulario = document.querySelector('#formulario');
const entrada = document.querySelector('#entrada');
const lista = document.querySelector('#lista');
const vazio = document.querySelector('#vazio');

let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];

function salvar() {
  localStorage.setItem('tarefas', JSON.stringify(tarefas));
}

function mostrar() {
  lista.innerHTML = '';

  tarefas.forEach((tarefa, indice) => {
    const item = document.createElement('li');
    if (tarefa.feita) item.classList.add('feita');

    const texto = document.createElement('span');
    texto.textContent = tarefa.texto;
    texto.addEventListener('click', () => {
      tarefa.feita = !tarefa.feita;
      salvar();
      mostrar();
    });

    const excluir = document.createElement('button');
    excluir.textContent = 'Excluir';
    excluir.addEventListener('click', () => {
      tarefas.splice(indice, 1);
      salvar();
      mostrar();
    });

    item.append(texto, excluir);
    lista.append(item);
  });

  vazio.hidden = tarefas.length > 0;
}

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const texto = entrada.value.trim();
  if (!texto) return;

  tarefas.push({ texto, feita: false });
  entrada.value = '';
  salvar();
  mostrar();
});

mostrar();