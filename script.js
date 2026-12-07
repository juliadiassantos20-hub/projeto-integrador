const dadosOrganelas = {
  mitocondria: "Mitocôndria: Responsável pela respiração celular e produção de energia (ATP) para a célula.",
  ribossomo: "Ribossomo: Estrutura responsável pela síntese de proteínas. Presente tanto em procariontes quanto em eucariontes.",
  lisossomo: "Lisossomo: Contém enzimas digestivas que realizam a digestão intracelular de substâncias e organelas velhas.",
  cloroplasto: "Cloroplasto: Exclusivo de células vegetais e algas, é o local onde ocorre a fotossíntese graças à clorofila."
};

function mostrarOrganela(nome) {
  const caixaInfo = document.getElementById("info-organela");
  caixaInfo.textContent = dadosOrganelas[nome];
}

function verificarResposta(escolha) {
  const resultado = document.getElementById("resultado-quiz");
  
  if (escolha === "mitocondria") {
    resultado.textContent = "Correto! A mitocôndria é a usina de energia da célula.";
    resultado.style.color = "#1b4332";
  } else {
    resultado.textContent = "Incorreto. Tente novamente!";
    resultado.style.color = "#b91c1c";
  }
}