/ Script para uma interação educativa: Quiz rápido sobre irrigação sustentável

// Função para iniciar o quiz
function iniciarQuiz() {
    const pergunta = "Qual das opções abaixo é a prática mais eficiente para reduzir o desperdício de água na irrigação?";
    const opcoes = [
        "Regar manualmente com mangueira aberta",
        "Usar sistemas de irrigação por gotejamento",
        "Irrigar apenas durante a chuva",
        "Deixar a água correr por horas sem controle"
    ];
    const respostaCorreta = 1; // índice da resposta correta

    let opcoesHTML = "";
    opcoes.forEach((opcao, index) => {
        opcoesHTML += `<button onclick="verificarResposta(${index}, ${respostaCorreta})">${opcao}</button><br><br>`;
    });

    document.getElementById("quiz").innerHTML = `
        <h4>${pergunta}</h4>
        ${opcoesHTML}
        <div id="resultado"></div>
    `;
}

// Função para verificar resposta
function verificarResposta(escolha, respostaCorreta) {
    const resultadoDiv = document.getElementById("resultado");
    if (escolha === respostaCorreta) {
        resultadoDiv.innerHTML = "<p style='color: green;'>Correto! Sistemas eficientes ajudam a economizar água.</p>";
    } else {
        resultadoDiv.innerHTML = "<p style='color: red;'>Incorreto. Tente novamente!</p>";
    }
}

// Adiciona evento ao carregar a página
window.onload = () => {
    document.getElementById("botaoQuiz").addEventListener("click", iniciarQuiz);
};
