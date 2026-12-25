// Calendário de Conteúdo — JavaScript puro, sem framework.
// Os posts ficam salvos no localStorage do navegador.

"use strict";

const CHAVE_ARMAZENAMENTO = "calendario-de-conteudo-v1";

const ROTULOS_STATUS = {
  ideia: "💡 Ideia",
  rascunho: "✏️ Rascunho",
  agendado: "📅 Agendado",
  publicado: "✅ Publicado",
};

// Posts de exemplo, mostrados só na primeira visita para a pessoa
// entender como o app funciona. Podem ser editados ou apagados.
const POSTS_EXEMPLO = [
  {
    id: "exemplo-1",
    titulo: "Bastidores: como preparamos as encomendas",
    legenda: "Por trás de cada pedido tem muito capricho 💛\nConta pra gente: você gosta de ver os bastidores?",
    plataforma: "Instagram",
    data: "",
    status: "ideia",
  },
  {
    id: "exemplo-2",
    titulo: "Promoção da semana",
    legenda: "Só até sábado: 15% OFF nos itens selecionados. Chama no WhatsApp e garante o seu!",
    plataforma: "Facebook",
    data: "",
    status: "rascunho",
  },
];

// ---------- Estado ----------

let posts = carregarPosts();
let filtroStatus = "todos";
let filtroPlataforma = "todas";
let termoBusca = "";

// ---------- Elementos da página ----------

const formulario = document.getElementById("formulario-post");
const campoId = document.getElementById("campo-id");
const campoTitulo = document.getElementById("campo-titulo");
const campoLegenda = document.getElementById("campo-legenda");
const campoPlataforma = document.getElementById("campo-plataforma");
const campoData = document.getElementById("campo-data");
const campoStatus = document.getElementById("campo-status");
const botaoSalvar = document.getElementById("botao-salvar");
const botaoCancelar = document.getElementById("botao-cancelar");
const tituloFormulario = document.getElementById("titulo-formulario");
const campoBusca = document.getElementById("campo-busca");
const selectPlataforma = document.getElementById("filtro-plataforma");
const listaPosts = document.getElementById("lista-posts");
const mensagemVazia = document.getElementById("mensagem-vazia");
const estatisticas = document.getElementById("estatisticas");
const aviso = document.getElementById("aviso");

// ---------- Persistência ----------

function normalizarPosts(dados) {
  // Limpeza única para dados que vêm de fora (localStorage ou arquivo
  // importado): mantém só itens com título de verdade e garante que
  // todo campo seja do tipo esperado. Sem isso, um titulo numérico
  // quebrava a busca (toLowerCase) e uma data numérica quebrava a
  // formatação (split). O id só é aceito em padrão seguro (letras,
  // números, - e _) e sem repetir: id cru no HTML quebrava o atributo
  // data-id e injetava marcação (XSS), e id duplicado fazia excluir
  // um post apagar todos com o mesmo id.
  if (!Array.isArray(dados)) return [];
  const idsUsados = new Set();
  const idSeguro = (idBruto) => {
    let id = String(idBruto || "");
    if (!/^[A-Za-z0-9_-]+$/.test(id) || idsUsados.has(id)) {
      do { id = gerarId(); } while (idsUsados.has(id));
    }
    idsUsados.add(id);
    return id;
  };
  return dados
    .filter((item) => item && typeof item.titulo === "string" && item.titulo.trim())
    .map((item) => ({
      id: idSeguro(item.id),
      titulo: item.titulo,
      legenda: typeof item.legenda === "string" ? item.legenda : "",
      plataforma:
        typeof item.plataforma === "string" && item.plataforma
          ? item.plataforma
          : "Instagram",
      // Data só no formato AAAA-MM-DD; qualquer outra coisa vira "sem data".
      data:
        typeof item.data === "string" && /^\d{4}-\d{2}-\d{2}$/.test(item.data)
          ? item.data
          : "",
      status: ROTULOS_STATUS[item.status] ? item.status : "ideia",
    }));
}

function carregarPosts() {
  try {
    const salvo = localStorage.getItem(CHAVE_ARMAZENAMENTO);
    if (salvo === null) return [...POSTS_EXEMPLO]; // primeira visita
    return normalizarPosts(JSON.parse(salvo));
  } catch {
    return [];
  }
}

function salvarPosts() {
  // Quota cheia ou modo privado faz setItem lançar exceção: avisar em
  // vez de quebrar no meio da ação fingindo que salvou.
  try {
    localStorage.setItem(CHAVE_ARMAZENAMENTO, JSON.stringify(posts));
    return true;
  } catch {
    mostrarAviso("Não consegui salvar no navegador 😕 Exporte um backup JSON para não perder seus posts.");
    return false;
  }
}

// ---------- Utilidades ----------

function escaparHtml(texto) {
  // Evita que texto digitado pelo usuário quebre a página (XSS).
  return String(texto ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatarData(dataIso) {
  if (!dataIso) return "sem data";
  const [ano, mes, dia] = dataIso.split("-");
  return `${dia}/${mes}/${ano}`;
}

function dataLocalHoje() {
  // Data de hoje no fuso de quem usa (formato ISO: AAAA-MM-DD).
  // Não usar toISOString(): ele é UTC, então à noite no Brasil
  // (UTC-3) já viraria o dia seguinte e um post agendado para
  // hoje apareceria como atrasado a partir das 21h.
  const agora = new Date();
  const ano = agora.getFullYear();
  const mes = String(agora.getMonth() + 1).padStart(2, "0");
  const dia = String(agora.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

let timerAviso = null;

function mostrarAviso(mensagem) {
  aviso.textContent = mensagem;
  aviso.hidden = false;
  // Cancela o timer do aviso anterior: sem isso, um aviso novo sumia
  // antes da hora, escondido pelo timer do aviso que veio antes.
  clearTimeout(timerAviso);
  timerAviso = setTimeout(() => { aviso.hidden = true; }, 2600);
}

function gerarId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

// ---------- Renderização ----------

function postsVisiveis() {
  const termo = termoBusca.trim().toLowerCase();
  return posts
    .filter((post) => filtroStatus === "todos" || post.status === filtroStatus)
    .filter((post) => filtroPlataforma === "todas" || post.plataforma === filtroPlataforma)
    .filter((post) =>
      !termo ||
      post.titulo.toLowerCase().includes(termo) ||
      (post.legenda || "").toLowerCase().includes(termo))
    // Com data primeiro (mais próxima no topo); sem data vão para o fim.
    // Empate retorna 0 (ordem original mantida), como manda o sort.
    .sort((a, b) => {
      const dataA = a.data || "9999";
      const dataB = b.data || "9999";
      return dataA < dataB ? -1 : dataA > dataB ? 1 : 0;
    });
}

function estaAtrasado(post) {
  return post.data && post.status !== "publicado" && post.data < dataLocalHoje();
}

function rotuloContagem(quantidade, singular, plural) {
  return quantidade === 1 ? singular : plural;
}

function renderizarEstatisticas() {
  const contar = (status) => posts.filter((post) => post.status === status).length;
  estatisticas.innerHTML = `
    <span class="estatistica"><strong>${posts.length}</strong> ${rotuloContagem(posts.length, "post no total", "posts no total")}</span>
    <span class="estatistica"><strong>${contar("ideia")}</strong> ${rotuloContagem(contar("ideia"), "ideia", "ideias")}</span>
    <span class="estatistica"><strong>${contar("agendado")}</strong> ${rotuloContagem(contar("agendado"), "agendado", "agendados")}</span>
    <span class="estatistica"><strong>${contar("publicado")}</strong> ${rotuloContagem(contar("publicado"), "publicado", "publicados")}</span>
    <span class="estatistica"><strong>${posts.filter(estaAtrasado).length}</strong> ${rotuloContagem(posts.filter(estaAtrasado).length, "atrasado", "atrasados")} ⚠️</span>`;
}

function renderizarLista() {
  const visiveis = postsVisiveis();
  mensagemVazia.hidden = visiveis.length > 0;
  // Dois textos: filtro sem resultado x nenhum post ainda. Precisa
  // trocar nos dois sentidos, senão o texto do filtro fica para sempre.
  mensagemVazia.textContent = posts.length > 0
    ? "Nenhum post bate com esse filtro/busca. Tente outra combinação 🔎"
    : "Nenhum post por aqui ainda. Adicione a primeira ideia no formulário ao lado 👈";

  listaPosts.innerHTML = visiveis.map((post) => `
    <article class="cartao" data-status="${escaparHtml(post.status)}">
      <div class="cartao-topo">
        <h3>${escaparHtml(post.titulo)}</h3>
        <span class="etiqueta">🗓️ ${formatarData(post.data)}</span>
      </div>
      <div class="etiquetas">
        <span class="etiqueta status-${escaparHtml(post.status)}">${ROTULOS_STATUS[post.status] || escaparHtml(post.status)}</span>
        <span class="etiqueta">${escaparHtml(post.plataforma)}</span>
        ${estaAtrasado(post) ? '<span class="etiqueta status-atrasado">⚠️ Atrasado</span>' : ""}
      </div>
      ${post.legenda ? `<p class="legenda">${escaparHtml(post.legenda)}</p>` : ""}
      <div class="cartao-acoes">
        <button type="button" data-acao="copiar" data-id="${escaparHtml(post.id)}" aria-label="Copiar legenda do post ${escaparHtml(post.titulo)}">📋 Copiar legenda</button>
        <button type="button" data-acao="editar" data-id="${escaparHtml(post.id)}" aria-label="Editar post ${escaparHtml(post.titulo)}">✏️ Editar</button>
        <button type="button" data-acao="duplicar" data-id="${escaparHtml(post.id)}" aria-label="Duplicar post ${escaparHtml(post.titulo)}">⧉ Duplicar</button>
        <button type="button" class="perigo" data-acao="excluir" data-id="${escaparHtml(post.id)}" aria-label="Excluir post ${escaparHtml(post.titulo)}">🗑️ Excluir</button>
      </div>
    </article>`).join("");
}

function renderizar() {
  renderizarEstatisticas();
  renderizarLista();
}

// ---------- CRUD ----------

function limparFormulario() {
  formulario.reset();
  campoId.value = "";
  tituloFormulario.textContent = "Novo post";
  botaoSalvar.textContent = "Adicionar post";
  botaoCancelar.hidden = true;
}

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const dados = {
    titulo: campoTitulo.value.trim(),
    legenda: campoLegenda.value.trim(),
    plataforma: campoPlataforma.value,
    data: campoData.value,
    status: campoStatus.value,
  };
  if (!dados.titulo) {
    // Título só com espaços passa no "required" do HTML: avisar em
    // vez de ignorar o envio em silêncio.
    mostrarAviso("Dê um título ao post antes de salvar 🙂");
    campoTitulo.focus();
    return;
  }

  const editando = Boolean(campoId.value);
  if (editando) {
    const indice = posts.findIndex((post) => post.id === campoId.value);
    if (indice >= 0) posts[indice] = { ...posts[indice], ...dados };
  } else {
    posts.push({ id: gerarId(), ...dados });
  }

  const salvou = salvarPosts();
  limparFormulario();
  renderizar();
  if (salvou) mostrarAviso(editando ? "Post atualizado ✔" : "Post adicionado ✔");
});

botaoCancelar.addEventListener("click", limparFormulario);

listaPosts.addEventListener("click", async (evento) => {
  const botao = evento.target.closest("button[data-acao]");
  if (!botao) return;
  const post = posts.find((item) => item.id === botao.dataset.id);
  if (!post) return;

  if (botao.dataset.acao === "copiar") {
    const texto = post.legenda || post.titulo;
    try {
      await navigator.clipboard.writeText(texto);
      mostrarAviso(post.legenda ? "Legenda copiada 📋" : "Sem legenda: copiei o título 📋");
    } catch {
      mostrarAviso("Não consegui copiar automaticamente 😕");
    }
  }

  if (botao.dataset.acao === "editar") {
    campoId.value = post.id;
    campoTitulo.value = post.titulo;
    campoLegenda.value = post.legenda || "";
    campoPlataforma.value = post.plataforma;
    campoData.value = post.data || "";
    campoStatus.value = post.status;
    tituloFormulario.textContent = "Editar post";
    botaoSalvar.textContent = "Salvar alterações";
    botaoCancelar.hidden = false;
    campoTitulo.focus();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (botao.dataset.acao === "duplicar") {
    // Cópia como ideia nova, sem data: ótimo para posts que se repetem
    // toda semana (promoção de sexta, bastidores etc.).
    posts.push({
      ...post,
      id: gerarId(),
      titulo: `${post.titulo} (cópia)`,
      data: "",
      status: "ideia",
    });
    const salvou = salvarPosts();
    renderizar();
    if (salvou) mostrarAviso("Post duplicado como ideia ⧉");
  }

  if (botao.dataset.acao === "excluir") {
    if (!confirm(`Excluir o post "${post.titulo}"?`)) return;
    posts = posts.filter((item) => item.id !== post.id);
    const salvou = salvarPosts();
    renderizar();
    if (salvou) mostrarAviso("Post excluído 🗑️");
  }
});

// ---------- Filtros e busca ----------

document.querySelectorAll("[data-filtro-status]").forEach((botao) => {
  botao.addEventListener("click", () => {
    document.querySelectorAll("[data-filtro-status]").forEach((item) => {
      item.classList.remove("ativo");
      item.setAttribute("aria-pressed", "false");
    });
    botao.classList.add("ativo");
    botao.setAttribute("aria-pressed", "true");
    filtroStatus = botao.dataset.filtroStatus;
    renderizarLista();
  });
});

selectPlataforma.addEventListener("change", () => {
  filtroPlataforma = selectPlataforma.value;
  renderizarLista();
});

campoBusca.addEventListener("input", () => {
  termoBusca = campoBusca.value;
  renderizarLista();
});

// ---------- Exportar / importar JSON ----------

document.getElementById("botao-exportar").addEventListener("click", () => {
  const conteudo = JSON.stringify(posts, null, 2);
  const url = URL.createObjectURL(new Blob([conteudo], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `calendario-de-conteudo-${dataLocalHoje()}.json`;
  link.click();
  URL.revokeObjectURL(url);
  mostrarAviso("Backup exportado ⬇");
});

// O botão é um <button> de verdade (alcançável por teclado); o input
// de arquivo fica escondido e só abre quando o botão é acionado.
document.getElementById("botao-importar").addEventListener("click", () => {
  document.getElementById("campo-importar").click();
});

document.getElementById("campo-importar").addEventListener("change", async (evento) => {
  const arquivo = evento.target.files[0];
  if (!arquivo) return;
  try {
    const dados = JSON.parse(await arquivo.text());
    if (!Array.isArray(dados)) throw new Error("formato inválido");
    // Mesma limpeza de quando carrega do localStorage: só itens com
    // título, tipos garantidos e id seguro sem repetir (ver
    // normalizarPosts).
    const importados = normalizarPosts(dados);
    // Arquivo sem nenhum post válido NÃO apaga os posts atuais.
    if (importados.length === 0) {
      mostrarAviso("Arquivo sem posts válidos: seus posts foram mantidos 😕");
      return;
    }
    // Importar substitui tudo: confirmar antes de trocar os dados.
    if (posts.length > 0 && !confirm(
      `Importar ${importados.length} posts? Isso substitui seus ${posts.length} posts atuais.`
    )) {
      mostrarAviso("Importação cancelada: seus posts foram mantidos.");
      return;
    }
    posts = importados;
    const salvou = salvarPosts();
    renderizar();
    if (salvou) mostrarAviso(`${posts.length} posts importados ⬆`);
  } catch {
    mostrarAviso("Arquivo inválido: esperava um JSON exportado daqui 😕");
  } finally {
    evento.target.value = ""; // permite importar o mesmo arquivo de novo
  }
});


// Exportar CSV (abre no Excel/Google Planilhas; ; como separador p/ PT-BR)
document.getElementById("botao-exportar-csv").addEventListener("click", () => {
  const escapar = (v) => {
    let texto = String(v ?? "");
    // Célula começando com = + - @ vira fórmula ao abrir na planilha:
    // o apóstrofo na frente força a planilha a tratar como texto.
    if (/^\s*[=+\-@]/.test(texto)) texto = `'${texto}`;
    return `"${texto.replaceAll('"', '""')}"`;
  };
  const linhas = [["titulo","legenda","plataforma","data","status"].join(";")];
  for (const post of posts) {
    linhas.push([post.titulo, post.legenda, post.plataforma, post.data, ROTULOS_STATUS[post.status] || post.status].map(escapar).join(";"));
  }
  const url = URL.createObjectURL(new Blob(["\ufeff" + linhas.join("\n")], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `calendario-de-conteudo-${dataLocalHoje()}.csv`;
  link.click();
  URL.revokeObjectURL(url);
  mostrarAviso("CSV exportado ⬇");
});

// Primeira renderização
renderizar();
