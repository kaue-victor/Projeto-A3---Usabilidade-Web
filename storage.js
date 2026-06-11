function getFavoritos() {
  return JSON.parse(localStorage.getItem("favoritos")) || [];
}

function salvarFavoritos(favoritos) {
  localStorage.setItem("favoritos", JSON.stringify(favoritos));
}

function toggleFavorito(produto) {
  let favoritos = getFavoritos();

  const existe = favoritos.find(item => item.id === produto.id);

  if (existe) {
    favoritos = favoritos.filter(item => item.id !== produto.id);
  } else {
    favoritos.push(produto);
  }

  salvarFavoritos(favoritos);
}