window.onload = function() {

  var botao = document.getElementById("btntema");
  var icone = document.getElementById("iconetema");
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

document.getElementById("formcontato").onsubmit = function() {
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