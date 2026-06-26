const API_URL = "http://localhost:3000";

async function fetchItems() {
  const response = await fetch(`${API_URL}/jogos`);
  const jogos = await response.json();
  return jogos;
}

function createCard(jogo) {
  const col = document.createElement("div");
  col.classList.add("col-sm-6", "col-md-4", "col-lg-4", "mb-4");

  col.innerHTML = `
    <div class="card h-100 card-jogo" onclick="window.location.href='detalhes.html?id=${jogo.id}'">
      <img src="${jogo.imagem}" class="card-img-top card-img-jogo" alt="${jogo.titulo}">
      <div class="card-body">
        <h5 class="card-title">${jogo.titulo}</h5>
        <p class="card-text text-muted small">${jogo.categoria} • ${jogo.ano}</p>
        <p class="card-text">${jogo.descricaoCurta}</p>
      </div>
      <div class="card-footer text-muted small">
        R$ ${jogo.preco.toFixed(2)} — ${jogo.desenvolvedora}
      </div>
    </div>
  `;

  return col;
}

function renderCards(jogos) {
  const lista = document.getElementById("lista-jogos");
  lista.innerHTML = "";
  jogos.forEach(jogo => lista.appendChild(createCard(jogo)));
}

function renderCarrossel(jogos) {
  const inner = document.getElementById("carousel-inner");
  if (!inner) return;

  const destaques = jogos.filter(j => j.destaque);
  destaques.forEach((jogo, index) => {
    const item = document.createElement("div");
    item.classList.add("carousel-item");
    if (index === 0) item.classList.add("active");

    item.innerHTML = `
      <img src="${jogo.imagem}" class="d-block w-100 carousel-img" alt="${jogo.titulo}">
      <div class="carousel-caption d-none d-md-block">
        <h5>${jogo.titulo}</h5>
        <p>${jogo.descricaoCurta}</p>
      </div>
    `;

    item.style.cursor = "pointer";
    item.addEventListener("click", () => {
      window.location.href = `detalhes.html?id=${jogo.id}`;
    });

    inner.appendChild(item);
  });
}

async function init() {
  const jogos = await fetchItems();
  renderCarrossel(jogos);
  renderCards(jogos);
}

init();