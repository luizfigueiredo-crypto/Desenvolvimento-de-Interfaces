const form = document.getElementById("form-tarefa");
const inputTarefa = document.getElementById("input-tarefa");
const selectMateria = document.getElementById("select-materia");
const lista = document.getElementById("lista");
const vazio = document.getElementById("vazio");
const textoProgresso = document.getElementById("texto-progresso");
const percentual = document.getElementById("percentual");
const barra = document.getElementById("barra-preenchida");
const btnTema = document.getElementById("btn-tema");
const botoesFiltro = document.querySelectorAll(".filtro");

let tarefas = carregar("tarefas", []);
let filtroAtual = "todas";

function carregar(chave, padrao) {
  try {
    const valor = JSON.parse(localStorage.getItem(chave));
    return valor ?? padrao;
  } catch {
    return padrao;
  }
}

function salvar() {
  try {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
  } catch {}
}

function adicionar(titulo, materia) {
  tarefas.unshift({ id: Date.now(), titulo, materia, feita: false });
  salvar();
  renderizar();
}

function alternar(id) {
  const t = tarefas.find((x) => x.id === id);
  if (t) t.feita = !t.feita;
  salvar();
  renderizar();
}

function excluir(id) {
  tarefas = tarefas.filter((x) => x.id !== id);
  salvar();
  renderizar();
}

function renderizar() {
  lista.innerHTML = "";

  const visiveis = tarefas.filter((t) => {
    if (filtroAtual === "pendentes") return !t.feita;
    if (filtroAtual === "concluidas") return t.feita;
    return true;
  });

  visiveis.forEach((t) => {
    const li = document.createElement("li");
    li.className = "item" + (t.feita ? " feita" : "");

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = t.feita;
    check.addEventListener("change", () => alternar(t.id));

    const info = document.createElement("div");
    info.className = "item-info";
    const titulo = document.createElement("div");
    titulo.className = "item-titulo";
    titulo.textContent = t.titulo;
    const tag = document.createElement("span");
    tag.className = "etiqueta";
    tag.textContent = t.materia;
    info.append(titulo, tag);

    const del = document.createElement("button");
    del.className = "btn-excluir";
    del.setAttribute("aria-label", "Excluir tarefa");
    del.textContent = "X";
    del.addEventListener("click", () => excluir(t.id));

    li.append(check, info, del);
    lista.appendChild(li);
  });

  vazio.classList.toggle("oculto", visiveis.length > 0);

  const total = tarefas.length;
  const feitas = tarefas.filter((t) => t.feita).length;
  const pct = total === 0 ? 0 : Math.round((feitas / total) * 100);
  textoProgresso.textContent = feitas + " de " + total + " concluidas";
  percentual.textContent = pct + "%";
  barra.style.width = pct + "%";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const titulo = inputTarefa.value.trim();
  if (!titulo) return;
  adicionar(titulo, selectMateria.value);
  form.reset();
  inputTarefa.focus();
});

botoesFiltro.forEach((btn) => {
  btn.addEventListener("click", () => {
    botoesFiltro.forEach((b) => b.classList.remove("ativo"));
    btn.classList.add("ativo");
    filtroAtual = btn.dataset.filtro;
    renderizar();
  });
});

function aplicarTema(escuro) {
  document.body.classList.toggle("escuro", escuro);
  btnTema.textContent = escuro ? "Claro" : "Escuro";
  try {
    localStorage.setItem("tema", JSON.stringify(escuro ? "escuro" : "claro"));
  } catch {}
}

btnTema.addEventListener("click", () => {
  aplicarTema(!document.body.classList.contains("escuro"));
});

aplicarTema(carregar("tema", "claro") === "escuro");
renderizar();
