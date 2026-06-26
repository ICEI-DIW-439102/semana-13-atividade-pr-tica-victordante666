const API_URL = "http://localhost:3000";

async function fetchItem(id) {
  const response = await fetch(`${API_URL}/jogos/${id}`);
  if (!response.ok) return null;
  const jogo = await response.json();
  return jogo;
}

function renderDetalhe(jogo) {
  const infoGeral = document.getElementById("info-geral");
  if (!infoGeral) return;

  infoGeral.innerHTML = `
    <div class="row">
      <div class="col-md-5 mb-3">
        <img src="${jogo.imagem}" class="img-fluid rounded shadow" alt="${jogo.titulo}">
      </div>
      <div class="col-md-7">
        <h2>${jogo.titulo}</h2>
        <hr>
        <p><strong>Categoria:</strong> ${jogo.categoria}</p>
        <p><strong>Desenvolvedora:</strong> ${jogo.desenvolvedora}</p>
        <p><strong>Ano:</strong> ${jogo.ano}</p>
        <p><strong>Preço:</strong> R$ ${jogo.preco.toFixed(2)}</p>
        <p><strong>Descrição:</strong> ${jogo.descricaoCompleta}</p>
        <a href="index.html" class="btn btn-secondary mt-2">← Voltar</a>
      </div>
    </div>
  `;

  const listaTags = document.getElementById("lista-tags");
  if (listaTags) {
    listaTags.innerHTML = jogo.tags
      .map(tag => `<span class="badge bg-dark me-2 mb-2 fs-6">${tag}</span>`)
      .join("");
  }
}

async function init() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");

  if (!id) {
    document.getElementById("info-geral").innerHTML =
      '<p class="text-danger">Nenhum jogo selecionado.</p>';
    return;
  }

  const jogo = await fetchItem(id);

  if (!jogo) {
    document.getElementById("info-geral").innerHTML =
      '<p class="text-danger">Jogo não encontrado.</p>';
    return;
  }

  renderDetalhe(jogo);
}

init();