let produtos = [];

document.addEventListener("DOMContentLoaded", async () => {
  produtos = await carregarProdutos();

  carregarCategorias();
  renderProdutos(produtos);
  renderFavoritos();

  setupBusca();
  setupFiltroCategoria();
});

function setupBusca() {
  const input = document.getElementById("search");

  input.addEventListener("input", aplicarFiltros);
}

function setupFiltroCategoria() {
  const select = document.getElementById("categoryFilter");

  select.addEventListener("change", aplicarFiltros);
}

function aplicarFiltros() {
  const termoBusca = document.getElementById("search").value.toLowerCase();
  const categoriaSelecionada = document.getElementById("categoryFilter").value;

  let produtosFiltrados = produtos.filter(produto =>
    produto.title.toLowerCase().includes(termoBusca)
  );

  if (categoriaSelecionada !== "todos") {
    produtosFiltrados = produtosFiltrados.filter(produto =>
      produto.category === categoriaSelecionada
    );
  }

  renderProdutos(produtosFiltrados);
}

function carregarCategorias() {
  const select = document.getElementById("categoryFilter");

  const categorias = [...new Set(produtos.map(produto => produto.category))];

  categorias.forEach(categoria => {
    const option = document.createElement("option");
    option.value = categoria;
    option.textContent = categoria;
    select.appendChild(option);
  });
}

function renderProdutos(lista) {
  const container = document.getElementById("produtos");
  const contador = document.getElementById("contador");

  container.innerHTML = "";
  contador.textContent = `${lista.length} produto(s) encontrado(s)`;

  const favoritos = getFavoritos();

  if (lista.length === 0) {
    container.innerHTML = `
      <div class="empty-box">
        <h4>Nenhum produto encontrado 😕</h4>
        <p>Tente buscar outro nome ou mudar a categoria.</p>
      </div>
    `;
    return;
  }

  lista.forEach(produto => {
    const isFav = favoritos.some(fav => fav.id === produto.id);

    const card = document.createElement("div");
    card.className = "col-sm-6 col-md-4 col-lg-3";

    card.innerHTML = `
      <div class="product-card">
        <div class="image-area">
          <img src="${produto.thumbnail}" alt="${produto.title}">
          <button class="favorite-btn ${isFav ? "active" : ""}">
            ${isFav ? "★" : "☆"}
          </button>
        </div>

        <div class="card-content">
          <span class="category">${produto.category}</span>
          <h5>${produto.title}</h5>

          <p class="price">R$ ${produto.price.toFixed(2)}</p>

          <button class="details-btn">
            Ver produto
          </button>
        </div>
      </div>
    `;

    const btnFavorito = card.querySelector(".favorite-btn");

    btnFavorito.addEventListener("click", () => {
      toggleFavorito(produto);
      aplicarFiltros();
      renderFavoritos();
    });

    container.appendChild(card);
  });
}

function renderFavoritos() {
  const container = document.getElementById("favoritos");
  container.innerHTML = "";

  const favoritos = getFavoritos();

  if (favoritos.length === 0) {
    container.innerHTML = `
      <div class="empty-box">
        <h4>Nenhum favorito ainda ⭐</h4>
        <p>Clique na estrela de um produto para salvá-lo aqui.</p>
      </div>
    `;
    return;
  }

  favoritos.forEach(produto => {
    const card = document.createElement("div");
    card.className = "col-sm-6 col-md-4 col-lg-3";

    card.innerHTML = `
      <div class="product-card favorite-card">
        <div class="image-area">
          <img src="${produto.thumbnail}" alt="${produto.title}">
        </div>

        <div class="card-content">
          <span class="category">${produto.category}</span>
          <h5>${produto.title}</h5>
          <p class="price">R$ ${produto.price.toFixed(2)}</p>

          <button class="remove-btn">
            Remover
          </button>
        </div>
      </div>
    `;

    const btnRemover = card.querySelector(".remove-btn");

    btnRemover.addEventListener("click", () => {
      toggleFavorito(produto);
      aplicarFiltros();
      renderFavoritos();
    });

    container.appendChild(card);
  });
}