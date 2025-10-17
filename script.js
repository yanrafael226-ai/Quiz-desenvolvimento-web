const questions = [
    {
        question: "Qual é o papel principal do HTML (HyperText Markup Language) no desenvolvimento web?",
        answers: [
            { id: 1, Text: "Definir a lógica e a interatividade do site.", correct: false },
            { id: 2, Text: "Estilizar a aparência e o design dos elementos da página.", correct: false },
            { id: 3, Text: "Gerenciar a comunicação com o servidor e bancos de dados.", correct: false },
            { id: 4, Text: "Estruturar e dar significado (semântica) ao conteúdo da página", correct: true },
        ],
    },
    {
        question: "Qual seletor CSS é usado corretamente para aplicar estilos a um elemento HTML com o atributo id='principal'?",
        answers: [
            { id: 1, Text: " *principal", correct: false },
            { id: 2, Text: ".principal", correct: false },
            { id: 3, Text: "principal", correct: false },
            { id: 4, Text: "#principal", correct: true },
        ],
    },
    {
        question: "Em JavaScript, qual é o valor retornado pela expressão typeof null?",
        answers: [
            { id: 1, Text: "undefined", correct: false },
            { id: 2, Text: "object", correct: true },
            { id: 3, Text: "string", correct: false },
            { id: 4, Text: "null", correct: false },
        ],
    },
    {
        question: "Qual atributo HTML deve ser usado em um formulário (<form>) para especificar para onde os dados coletados devem ser enviados quando o formulário é submetido?",
        answers: [
            { id: 1, Text: "target", correct: false },
            { id: 2, Text: "action", correct: true },
            { id: 3, Text: "method", correct: false },
            { id: 4, Text: "src", correct: false },
        ],
    },
    {
        question: "No Modelo de Caixa (Box Model) do CSS, qual é a ordem correta dos componentes, partindo do conteúdo interno para o elemento externo?",
        answers: [
            { id: 1, Text: "Conteúdo > Preenchimento > Margem > Borda", correct: false },
            { id: 2, Text: "Borda > Preenchimento > Conteúdo > Margem", correct: false },
            { id: 3, Text: "Conteúdo > Preenchimento > Borda > Margem", correct: true },
            { id: 4, Text: "Margem > Borda > Preenchimento > Conteúdo", correct: false },
        ],
    },
    {
        question: "Qual método JavaScript é o mais adequado e eficiente para selecionar um único elemento no DOM (Document Object Model) usando um seletor CSS específico (por exemplo, #menu li.ativo)?",
        answers: [
            { id: 1, Text: "querySelectorAll()", correct: false },
            { id: 2, Text: "getElementsByClassName()", correct: false },
            { id: 3, Text: "querySelector()", correct: true },
            { id: 4, Text: "getElementById()", correct: false },
        ],
    },
    {
        question: "Qual valor da propriedade display do CSS é a base para o modelo de layout Flexbox, amplamente utilizado para alinhamento e distribuição de espaço em uma única dimensão (linha ou coluna)?",
        answers: [
            { id: 1, Text: " display: grid;", correct: false },
            { id: 2, Text: "display: flex;", correct: true },
            { id: 3, Text: "display: block;", correct: false },
            { id: 4, Text: "display: inline;", correct: false }, // CORRIGIDO: Era 'true', agora é 'false'
        ],
    },
    {
        question: "Em JavaScript moderno (ES6+), qual palavra-chave deve ser usada para declarar uma variável que tem escopo de bloco e pode ser reatribuída posteriormente?",
        answers: [
            { id: 1, Text: " let", correct: true },
            { id: 2, Text: "static", correct: false },
            { id: 3, Text: "const", correct: false },
            { id: 4, Text: "var", correct: false },
        ],
    },
    {
        question: "Em JavaScript, qual é o método padrão e recomendado para anexar uma função que será executada quando ocorre um evento específico (por exemplo, um clique) em um elemento, permitindo múltiplos manipuladores para o mesmo evento?",
        answers: [
            { id: 1, Text: " attachEvent()", correct: false },
            { id: 2, Text: "onclick = minhaFuncao;", correct: false },
            { id: 3, Text: "onEvent()", correct: false },
            { id: 4, Text: "addEventListener()", correct: true },
        ],
    },
    {
        question: "Qual propriedade CSS é mais adequada para tornar um texto em negrito (bold)?",
        answers: [
            { id: 1, Text: "text-transform", correct: false },
            { id: 2, Text: "text-decoration", correct: false },
            { id: 3, Text: "font-style", correct: false },
            { id: 4, Text: "font-weight", correct: true },
        ],
    },
    
      {
        question: "Qual é o propósito principal da tag <html> em um documento HTML?",
        answers: [
            { id: 1, Text: "Exibir o conteúdo visível da página, como texto e imagens", correct: false },
            { id: 2, Text: "Conter metadados e links para folhas de estilo CSS e scripts JavaScript.", correct: false },
            { id: 3, Text: "Definir o título da página exibido na aba do navegador.", correct: false },
            { id: 4, Text: "Envolver todo o conteúdo da página, definindo o elemento raiz do documento.", correct: true },
        ],
    },

     {
        question: "Qual valor do atributo type da tag input deve ser usado para criar um campo de senha, onde o texto digitado fica oculto?",
        answers: [
            { id: 1, Text: "hidden", correct: false },
            { id: 2, Text: "password", correct: true },
            { id: 3, Text: "text", correct: false },
            { id: 4, Text: "safe", correct: false },
        ],
    },

     {
        question: "Na tag <img>, qual atributo é obrigatório e usado para fornecer um texto alternativo que é útil para acessibilidade e quando a imagem não pode ser carregada?",
        answers: [
            { id: 1, Text: "alt", correct: true },
            { id: 2, Text: "title", correct: false },
            { id: 3, Text: "caption", correct: false },
            { id: 4, Text: "href", correct: false},
        ],
    },

     {
        question: "Qual é a função do atributo lang na tag <html>?",
        answers: [
            { id: 1, Text: "Define o idioma principal do conteúdo do documento, auxiliando motores de busca e ferramentas de acessibilidade.", correct: true },
            { id: 2, Text: "Determina a direção da escrita do texto (da direita para a esquerda ou da esquerda para a direita).", correct: false },
            { id: 3, Text: "Define a codificação de caracteres do documento, como UTF-8.", correct: false },
            { id: 4, Text: "Especifica a linguagem de programação principal usada na página (por exemplo, 'js' para JavaScript).", correct: false },
        ],
    },

     {
        question: "Qual propriedade CSS é mais adequada para tornar um texto em negrito (bold)?",
        answers: [
            { id: 1, Text: "Dentro da tag <footer>, para garantir que os estilos sejam carregados por último.", correct: false },
            { id: 2, Text: "Logo após a tag de fechamento </body>.", correct: false },
            { id: 3, Text: "Dentro da tag <head>, usando a tag <link> para um arquivo externo ou <style> para CSS interno.", correct: true },
            { id: 4, Text: "Dentro da tag <body>, usando o elemento <style>.", correct: false },
        ],
    },
];

// Referências aos elementos HTML
const welcomeScreen = document.getElementById("welcomeScreen");
const userNameInput = document.getElementById("userNameInput");
const startButton = document.getElementById("startButton");

const quizScreen = document.getElementById("quizScreen");
const questionElement = document.getElementById("question");
const answersbuttons = document.getElementById("answer-buttons");
const nextbutton = document.getElementById("next-btn");

const resultScreen = document.getElementById("resultScreen");
const finalMessageElement = document.getElementById("finalMessage");
const performanceMessageElement = document.getElementById("performanceMessage");
const playAgainBtn = document.getElementById("playAgainBtn");

// Variáveis de estado do quiz
let currentQuestionIndex = 0;
let score = 0;
let incorrectAnswers = 0; // Para o gráfico
let userName = ""; // Para o nome do usuário
let myChart = null; // Para armazenar a instância do Chart.js

// --- Funções de Controle de Telas ---
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
}

// --- Funções do Quiz ---
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    incorrectAnswers = 0; // Resetar erros
    nextbutton.innerHTML = "Próximo";
    showQuestion();
    showScreen('quizScreen'); // Garante que a tela do quiz é mostrada
}

function resetState() {
    nextbutton.style.display = "none";
    while (answersbuttons.firstChild) {
        answersbuttons.removeChild(answersbuttons.firstChild);
    }
}

function showQuestion() {
    resetState();

    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = `${questionNo}. ${currentQuestion.question}`;

    currentQuestion.answers.forEach((answer) => {
        const button = document.createElement("button");
        button.innerHTML = answer.Text;
        button.dataset.id = answer.id;
        button.classList.add("btn");
        button.dataset.correct = answer.correct; // Armazena a correção no dataset
        button.addEventListener("click", selectAnswer);
        answersbuttons.appendChild(button);
    });
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    // O valor do dataset é sempre uma string, então compare com "true"
    const isCorrect = selectedBtn.dataset.correct === "true"; 

    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
        incorrectAnswers++; // Incrementa erros
        // Revela a resposta correta
        Array.from(answersbuttons.children).forEach((button) => {
            if (button.dataset.correct === "true") {
                button.classList.add("correct");
            }
        });
    }

    // Desabilita todos os botões após uma seleção
    Array.from(answersbuttons.children).forEach((button) => {
        button.disabled = true;
    });
    nextbutton.style.display = "block";
}

function showResults() {
    resetState();
    
    // Calcular a porcentagem de acertos
    const totalQuestions = questions.length;
    const percentage = (score / totalQuestions) * 100;
    
    let performanceMessage = "";
    if (percentage >= 80) {
        performanceMessage = "Excelente!";
    } else if (percentage >= 50 && percentage < 80) {
        performanceMessage = "Bom desempenho!";
    } else {
        performanceMessage = "Precisa melhorar!";
    }

    finalMessageElement.innerHTML = `Olá ${userName}, você acertou ${score} de ${totalQuestions} perguntas!`;
    performanceMessageElement.innerHTML = `Desempenho: ${performanceMessage}`;
    
    playAgainBtn.innerHTML = "Jogar Novamente";
    playAgainBtn.style.display = "block";

    // Desenhar o gráfico
    drawPerformanceChart(score, incorrectAnswers, totalQuestions - score - incorrectAnswers);

    showScreen('resultScreen'); // Mostra a tela de resultados
}


function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResults(); // Chama showResults ao invés de showScore
    }
}

// --- Funções do Gráfico ---
function drawPerformanceChart(acertos, erros, naoRespondidas) {
    // Se um gráfico anterior existe, destrua-o para evitar sobreposição
    if (myChart) {
        myChart.destroy();
    }

    const ctx = document.getElementById('performanceChart').getContext('2d');
    myChart = new Chart(ctx, {
        type: 'pie', // Ou 'doughnut'
        data: {
            labels: ['Acertos', 'Erros', 'Não Respondidas'],
            datasets: [{
                data: [acertos, erros, naoRespondidas],
                backgroundColor: [
                    'rgba(75, 192, 192, 0.8)', // Verde para acertos
                    'rgba(255, 99, 132, 0.8)', // Vermelho para erros
                    'rgba(201, 203, 207, 0.8)' // Cinza para não respondidas
                ],
                borderColor: [
                    'rgba(75, 192, 192, 1)',
                    'rgba(255, 99, 132, 1)',
                    'rgba(201, 203, 207, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'top',
                },
                title: {
                    display: true,
                    text: 'Resumo do Desempenho'
                }
            }
        },
    });
}


// --- Event Listeners ---
startButton.addEventListener("click", () => {
    userName = userNameInput.value.trim();
    if (userName === "") {
        alert("Por favor, digite seu nome para começar o quiz.");
        return;
    }
    showScreen('quizScreen');
    startQuiz();
});

nextbutton.addEventListener("click", () => {
    handleNextButton();
});

playAgainBtn.addEventListener("click", () => {
    showScreen('welcomeScreen'); // Volta para a tela de boas-vindas para um novo nome/recomeço
    userNameInput.value = ""; // Limpa o campo do nome
});

// Inicializa mostrando a tela de boas-vindas
showScreen('welcomeScreen');