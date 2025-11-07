window.onload = function() {

  var botao = document.getElementById("btn-tema");
  var icone = document.getElementById("icone-tema");
  var corpo = document.body;

  botao.onclick = function() {
    if (corpo.className == "escuro") {
      corpo.className = "claro";
      icone.innerHTML = "🌙";
    } else {
      corpo.className = "escuro";
      icone.innerHTML = "☀️";
    }
  };
  }

let modal = document.getElementsByTagName("dialog")[0];

function abrir() {
  modal.showModal();
}

function fechar() {
  modal.close();
}

document.getElementById("form-contato").onsubmit = function() {
  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim();

  if (!nome || !email) {
    alert("Preencha nome e e-mail!");
    return false;
  } else {
    alert("Obrigado, " + nome + "!");
    return true;
  }
};