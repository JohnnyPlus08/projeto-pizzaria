import { Pizza } from "./Pizza.js";
import { Brotinho, Tradicional, Grande } from "./Tamanho.js";
import { TradicionalBorda, Catupiry, SemBorda } from "./Borda.js";
import { Calabresa, Mussarela, Frango } from "./Sabor.js";

window.criarPizza = function () {
  const tamanhoSelecionado = document.getElementById("tamanho").value;
  let tamanho;

  if (tamanhoSelecionado === "brotinho") {
    tamanho = new Brotinho();
  } else if (tamanhoSelecionado === "tradicional") {
    tamanho = new Tradicional();
  } else {
    tamanho = new Grande();
  }

  const bordaSelecionada = document.getElementById("borda").value;
  let borda;

  if (bordaSelecionada === "tradicional") {
    borda = new TradicionalBorda();
  } else if (bordaSelecionada === "catupiry") {
    borda = new Catupiry();
  } else {
    borda = new SemBorda();
  }

  const saborSelecionado = document.getElementById("sabor").value;
  let sabor;

  if (saborSelecionado === "calabresa") {
    sabor = new Calabresa();
  } else if (saborSelecionado === "mussarela") {
    sabor = new Mussarela();
  } else {
    sabor = new Frango();
  }

  const pizza = new Pizza(tamanho, borda, sabor);

  document.getElementById("resultado").textContent = pizza.descricao();
};