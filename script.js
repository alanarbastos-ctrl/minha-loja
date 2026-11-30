// =========================================
// VARIÁVEIS GLOBAIS
// =========================================
let productList;
let cartList;
let totalEl;
let cartCount;
let miniList;
let miniTotal;
let btnFinalizar;
let mensagemCompra;

// Estado atual do carrinho
let carrinho = [];

// =========================================
// DADOS DOS PRODUTOS
// =========================================
// Imagens neutras para funcionar direto no GitHub sem precisar de pasta local
const produtos = [
  {
    id: 1,
    nome: "Smartphone Minimal",
    preco: 1500,
    imagem: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 2,
    nome: "Camiseta Básica Algodão",
    preco: 80,
    imagem: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: 3,
    nome: "Relógio Clássico",
    preco: 250,
    imagem: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=400&q=80"
  }
];

// =========================================
// RENDERIZAÇÃO DOS PRODUTOS
// =========================================
function renderizarProdutos() {
  productList.innerHTML = "";

  produtos.forEach(produto => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
      <div>
        <img src="${produto.imagem}" alt="${produto.nome}">
        <h3>${produto.nome}</h3>
        <p>R$ ${produto.preco.toFixed(2).replace('.', ',')}</p>
      </div>
      <button>Adicionar ao carrinho</button>
    `;

    card.querySelector("button").addEventListener("click", () => {
      adicionarAoCarrinho(produto.id);
    });

    productList.appendChild(card);
  });
}

// =========================================
// LÓGICA DO CARRINHO
// =========================================
function adicionarAoCarrinho(id) {
  const produto = produtos.find(p => p.id === id);
  if (produto) {
    carrinho.push(produto);
    salvarCarrinho();
  }
}

function renderizarCarrinho() {
  cartList.innerHTML = "";
  let total = 0;

  if (carrinho.length === 0) {
    cartList.innerHTML = "<li style='color: #718096; justify-content: center;'>Seu carrinho está vazio.</li>";
  }

  carrinho.forEach((item, index) => {
    total += item.preco;

    const li = document.createElement("li");
    li.innerHTML = `
      <span>${item.nome} — R$ ${item.preco.toFixed(2).replace('.', ',')}</span>
      <button>Remover</button>
    `;

    li.querySelector("button").addEventListener("click", () => {
      carrinho.splice(index, 1);
      salvarCarrinho();
    });

    cartList.appendChild(li);
  });

  totalEl.textContent = `Total: R$ ${total.toFixed(2).replace('.', ',')}`;
}

function atualizarMiniCarrinho() {
  cartCount.textContent = carrinho.length;
  miniList.innerHTML = "";
  let total = 0;

  if (carrinho.length === 0) {
    miniList.innerHTML = "<li style='color: #718096;'>Nenhum item</li>";
  }

  carrinho.forEach(item => {
    total += item.preco;
    const li = document.createElement("li");
    li.textContent = `${item.nome} - R$ ${item.preco.toFixed(2).replace('.', ',')}`;
    miniList.appendChild(li);
  });

  miniTotal.textContent = `Total: R$ ${total.toFixed(2).replace('.', ',')}`;
}

function finalizarCompra() {
  if (carrinho.length === 0) {
    mensagemCompra.textContent = "Seu carrinho está vazio!";
    mensagemCompra.style.color = "#e53e3e";
    return;
  }

  mensagemCompra.textContent = "Compra realizada com sucesso!";
  mensagemCompra.style.color = "#2f855a";

  carrinho = [];
  salvarCarrinho();
}

function salvarCarrinho() {
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  renderizarCarrinho();
  atualizarMiniCarrinho();
}

// =========================================
// FORMULÁRIO DE CONTATO E LISTA DE TAREFAS
// =========================================
function configurarExtras() {
  // Formulário de Contato
  const form = document.getElementById("formulario");
  const mensagemForm = document.getElementById("mensagem");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nome = document.getElementById("nome").value.trim();
    mensagemForm.textContent = `Obrigada pelo contato, ${nome}! Retornaremos em breve.`;
    mensagemForm.style.color = "#2f855a";
    form.reset();
  });

  // Lista de Tarefas / Anotações
  const btnAdicionar = document.getElementById("adicionar");
  const inputTarefa = document.getElementById("nova-tarefa");
  const listaTarefas = document.getElementById("lista-tarefas");

  btnAdicionar.addEventListener("click", () => {
    const texto = inputTarefa.value.trim();
    if (texto === "") return;

    const li = document.createElement("li");
    li.innerHTML = `
      <span>${texto}</span>
      <button title="Remover">✕</button>
    `;

    li.querySelector("button").addEventListener("click", () => {
      li.remove();
    });

    listaTarefas.appendChild(li);
    inputTarefa.value = "";
  });
}

// =========================================
// INICIALIZAÇÃO DO SISTEMA
// =========================================
document.addEventListener("DOMContentLoaded", () => {
  productList = document.getElementById("product-list");
  cartList = document.getElementById("cart-list");
  totalEl = document.getElementById("total");
  cartCount = document.getElementById("cart-count");
  miniList = document.getElementById("mini-cart-list");
  miniTotal = document.getElementById("mini-total");
  btnFinalizar = document.getElementById("finalizar-compra");
  mensagemCompra = document.getElementById("mensagem-compra");

  // Carrega carrinho salvo anteriormente
  carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

  renderizarProdutos();
  renderizarCarrinho();
  atualizarMiniCarrinho();
  configurarExtras();

  btnFinalizar.addEventListener("click", finalizarCompra);
});