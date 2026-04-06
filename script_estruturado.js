const display = document.getElementById("display");
const botoes = document.querySelectorAll(".botao");

let expressao = "";

function atualizarDisplay(valor) {
  display.value = valor || "0";
}

function limpar() {
  expressao = "";
  atualizarDisplay("0");
}

function adicionarValor(valor) {
  if (display.value === "0" && valor !== ".") {
    expressao = valor;
  } else {
    expressao += valor;
  }

  atualizarDisplay(expressao);
}

function calcular() {
  try {
    const resultado = eval(expressao);

    if (resultado === undefined || isNaN(resultado)) {
      atualizarDisplay("Erro");
      expressao = "";
      return;
    }

    expressao = String(resultado);
    atualizarDisplay(expressao);
  } catch (erro) {
    atualizarDisplay("Erro");
    expressao = "";
  }
}

function tratarClique(evento) {
  const valor = evento.target.dataset.valor;
  if (!valor) return;

  if (valor === "C") {
    limpar();
    return;
  }
  if (valor === "=") {
    calcular();
    return;
  }
  adicionarValor(valor);
}

botoes.forEach(function (botao) {
  botao.addEventListener("click", tratarClique);
});
