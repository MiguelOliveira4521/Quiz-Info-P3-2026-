// Aqui estão as perguntas do jogo
const perguntas = [
    {
        pergunta: "Qual é a principal função das tags semânticas no HTML, como <header>, <main> e <footer>?",
        opcoes: [
            "Adicionar efeitos visuais à página",
            "Organizar o conteúdo, indicando o significado de cada parte",
            "Executar comandos JavaScript automaticamente",
            "Definir cores e tamanhos dos elementos"
        ],
        resposta: 1
    },
    {
        pergunta: "No modelo de caixas (Box Model) do CSS, quais propriedades representam as camadas ao redor do conteúdo de um elemento?",
        opcoes: [
            "Color, font-size e background",
            "Width, height e display",
            "Position, flex e grid",
            "Padding, border e margin"
        ],
        resposta: 3
    },
    {
        pergunta: "Em CSS, qual é a diferença entre os seletores .botao e #botao?",
        opcoes: [
            "O ponto seleciona um ID e a cerquilha seleciona uma classe",
            "O ponto seleciona uma classe e a cerquilha seleciona um ID",
            "Ambos selecionam somente elementos HTML",
            "Não existe diferença entre eles"
        ],
        resposta: 1
    },
    {
        pergunta: "Em JavaScript, qual alternativa descreve corretamente a diferença entre let e const?",
        opcoes: [
            "let declara constantes e const declara variáveis que sempre mudam",
            "Ambos impedem qualquer alteração no valor",
            "let permite reatribuir valores, enquanto const impede a reatribuição",
            "const só pode ser utilizado dentro de funções"
        ],
        resposta: 2
    },
    {
        pergunta: "Para que serve o método addEventListener() em JavaScript?",
        opcoes: [
            "Detectar e executar ações quando um evento acontece",
            "Alterar automaticamente o estilo de todos os elementos",
            "Criar novas páginas HTML",
            "Armazenar informações permanentemente no navegador"
        ],
        resposta: 0
    },
    {
        pergunta: "O que o método document.getElementById('titulo') faz?",
        opcoes: [
            "Cria um elemento chamado titulo",
            "Altera o conteúdo de todos os títulos da página",
            "Procura um elemento HTML que tenha o ID 'titulo'",
            "Remove o elemento que possui esse ID"
        ],
        resposta: 2
    },
    {
        pergunta: "Qual é a principal diferença entre textContent e innerHTML?",
        opcoes: [
            "textContent altera o CSS, enquanto innerHTML altera o JavaScript",
            "textContent trabalha com texto, enquanto innerHTML interpreta conteúdo HTML",
            "Ambos servem exclusivamente para adicionar imagens",
            "innerHTML só funciona dentro de arquivos CSS"
        ],
        resposta: 1
    },
    {
        pergunta: "Considerando um array chamado perguntas, qual é o índice do seu primeiro elemento em JavaScript?",
        opcoes: [
            "1",
            "-1",
            "0",
            "Depende da quantidade de elementos"
        ],
        resposta: 2
    },
    {
        pergunta: "Em uma estrutura condicional, qual é a função do operador === em JavaScript?",
        opcoes: [
            "Comparar se dois valores são iguais, considerando também seus tipos",
            "Atribuir um valor a uma variável",
            "Verificar se um valor é maior que outro",
            "Somar dois valores e comparar o resultado"
        ],
        resposta: 0
    },
    {
        pergunta: "Qual método JavaScript permite criar um novo elemento HTML por meio do DOM?",
        opcoes: [
            "document.getElementById()",
            "document.createElement()",
            "console.log()",
            "addEventListener()"
        ],
        resposta: 1
    }
];

// Trabalhando as minhas variáveis Variáveis

let perguntaAtual = 0;
let pontuacao = 0;
let respondido = false;


// Essa parte funciona pra conectar com o HTML

const perguntaElemento = document.getElementById("pergunta");
const opcoesElemento = document.getElementById("opcoes");
const feedbackElemento = document.getElementById("feedback");
const pontuacaoElemento = document.getElementById("pontuacao");
const progressoElemento = document.getElementById("progresso")
const barraElemento = document.getElementById("barra");

const proximaBotao = document.getElementById("proxima");

const quizElemento = document.getElementById("quiz");
const resultadoElemento = document.getElementById("resultado");

const pontuacaoFinal = document.getElementById("pontuacao-final");
const mensagemFinal = document.getElementById("mensagem-final");

const reiniciarBotao = document.getElementById("reiniciar");


// Essa parte faz o funcionamento de mostrar a pergunta

function mostrarPergunta() {

    respondido = false;
    feedbackElemento.textContent = "";
    proximaBotao.hidden = true;
    opcoesElemento.innerHTML = "";
    const pergunta = perguntas[perguntaAtual];
    perguntaElemento.textContent = pergunta.pergunta;
    progressoElemento.textContent =
        "Pergunta " + (perguntaAtual + 1) +
        " de " + perguntas.length;

    pontuacaoElemento.textContent =
        "Pontos: " + pontuacao;

    barraElemento.style.width =
        ((perguntaAtual + 1) / perguntas.length * 100) + "%";


    // Criando alternativas

    for (let i = 0; i < pergunta.opcoes.length; i++) {

        const botao = document.createElement("button");
        botao.textContent = pergunta.opcoes[i];
        botao.classList.add("opcao");
        botao.addEventListener("click", function() {
            verificarResposta(i, botao);
        });

        opcoesElemento.appendChild(botao);
    }
}


// Essa parte aqui ela verifica a resposta 

function verificarResposta(indice, botaoSelecionado) {

    if (respondido === true) {
        return;
    }

    respondido = true;
    const pergunta = perguntas[perguntaAtual];
    const botoes = opcoesElemento.children;

    if (indice === pergunta.resposta) {
        feedbackElemento.textContent = "Correto! Muito bem!";
        feedbackElemento.style.color = "#00fbab";
        botaoSelecionado.classList.add("correta");
        pontuacao++;
    } else {
        feedbackElemento.textContent = "Resposta incorreta!";
        feedbackElemento.style.color = "#ff1a1a";
        botaoSelecionado.classList.add("errada");
        botoes[pergunta.resposta].classList.add("correta");
    }

    pontuacaoElemento.textContent = "Pontos: " + pontuacao;

    // Desativando as alternativas
    for (let i = 0; i < botoes.length; i++) {
        botoes[i].disabled = true;
    }

    proximaBotao.hidden = false;
}


// Passo para a próxima pergunta 
function proximaPergunta() {

    perguntaAtual++;
    if (perguntaAtual < perguntas.length) {
        mostrarPergunta();
    } else {
        mostrarResultado();
    }
}


// 7. RESULTADO FINAL
function mostrarResultado() {
    quizElemento.hidden = true;
    resultadoElemento.hidden = false;
    pontuacaoFinal.textContent =
        "Você acertou " + pontuacao +
        " de " + perguntas.length + " perguntas!";


    if (pontuacao >= 7) {
        mensagemFinal.textContent =
            "Excelente! Você domina o assunto!";

    } else if (pontuacao >= 5) {
        mensagemFinal.textContent =
            "Bom trabalho! Você está indo bem!";

    } else {
        mensagemFinal.textContent =
            "Tente novamente! Continue estudando!";
    }
}

// Parte responsável por reiniciar o jogo 
function reiniciarJogo() {
    perguntaAtual = 0;
    pontuacao = 0;
    respondido = false;
    resultadoElemento.hidden = true;
    quizElemento.hidden = false;
    mostrarPergunta();
}

// Eventos dos botões 
proximaBotao.addEventListener("click", proximaPergunta);

reiniciarBotao.addEventListener("click", reiniciarJogo);


// Inicialização do jogo 
console.log("Quiz iniciado!");
mostrarPergunta();


