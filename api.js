const API_URL = "https://dummyjson.com/products";

async function carregarProdutos() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    return data.products;
  } catch (error) {
    console.error("Erro ao carregar produtos:", error);
    return [];
  }
}