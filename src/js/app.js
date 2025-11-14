
const questions = [
    // NIVEL 1 – Conceptos básicos de programación
    {
        explanation: "Una <strong>variable</strong> es un espacio en memoria donde podemos almacenar datos. Piensa en ella como una caja donde guardas información que puedes usar más tarde en tu programa.",
        question: "¿Qué es una variable en programación?",
        options: [
            "Un valor que no puede cambiar",
            "Un espacio en memoria para almacenar datos",
            "Un tipo de bucle",
            "Un error en el código"
        ],
        correct: 1
    },
    {
        explanation: "Un <strong>dato</strong> es cualquier información que puede ser procesada por un programa. Puede ser un número, texto, verdadero/falso, o cualquier otro tipo de información.",
        question: "¿Qué es un dato en programación?",
        options: [
            "Un tipo de variable especial",
            "Cualquier información procesable por un programa",
            "Un error en el código",
            "Un lenguaje de programación"
        ],
        correct: 1
    },
    {
        explanation: "Una <strong>constante</strong> es similar a una variable, pero su valor no puede cambiar una vez asignado. Es como una caja que se sella después de guardar algo.",
        question: "¿Qué es una constante?",
        options: [
            "Una variable que puede cambiar su valor",
            "Un valor que no puede cambiar una vez asignado",
            "Un tipo de bucle",
            "Un error de programación"
        ],
        correct: 1
    },
    {
        explanation: "Un <strong>algoritmo</strong> es una serie de pasos ordenados para resolver un problema. Es como una receta de cocina: sigue instrucciones paso a paso para obtener un resultado.",
        question: "¿Qué es un algoritmo?",
        options: [
            "Un lenguaje de programación",
            "Un tipo de variable",
            "Una serie de pasos para resolver un problema",
            "Un error común en programación"
        ],
        correct: 2
    },
    {
        explanation: "Un <strong>lenguaje de programación</strong> es un conjunto de reglas y símbolos que nos permite comunicarnos con las computadoras. Es como un idioma especial para dar instrucciones a la computadora.",
        question: "¿Qué es un lenguaje de programación?",
        options: [
            "Un tipo de algoritmo",
            "Un conjunto de reglas para comunicarse con computadoras",
            "Una base de datos",
            "Un error de sintaxis"
        ],
        correct: 1
    },
    {
        explanation: "El <strong>pseudocódigo</strong> es una forma de escribir algoritmos usando un lenguaje similar al humano, antes de programarlo en un lenguaje específico. Ayuda a planificar sin preocuparse por la sintaxis exacta.",
        question: "¿Qué es el pseudocódigo?",
        options: [
            "Un lenguaje de programación real",
            "Una forma de escribir algoritmos en lenguaje similar al humano",
            "Un tipo de variable",
            "Un error de código"
        ],
        correct: 1
    },
    {
        explanation: "Un <strong>bucle</strong> (o ciclo) permite repetir un bloque de código varias veces. Es útil cuando necesitas hacer la misma tarea muchas veces sin escribir el código repetidamente.",
        question: "¿Para qué sirve un bucle en programación?",
        options: [
            "Para detener el programa",
            "Para repetir un bloque de código",
            "Para declarar variables",
            "Para mostrar mensajes en pantalla"
        ],
        correct: 1
    },
    {
        explanation: "Una <strong>función</strong> es un bloque de código que realiza una tarea específica y puede reutilizarse. Es como una mini-receta dentro de tu programa que puedes usar cuando la necesites.",
        question: "¿Qué es una función?",
        options: [
            "Un tipo de dato",
            "Un error en el código",
            "Un bloque de código reutilizable",
            "Una variable global"
        ],
        correct: 2
    },
    {
        explanation: "Una <strong>condicional</strong> permite que el programa tome decisiones. Ejecuta diferentes bloques de código dependiendo de si una condición es verdadera o falsa.",
        question: "¿Qué hace una estructura condicional (if/else)?",
        options: [
            "Repite código varias veces",
            "Almacena datos en memoria",
            "Ejecuta código según una condición",
            "Define una función"
        ],
        correct: 2
    },
    {
        explanation: "Los <strong>tipos de datos</strong> definen qué tipo de información puede almacenar una variable. Los más comunes son números, texto (strings) y valores verdadero/falso (booleanos).",
        question: "¿Cuál de estos es un tipo de dato común en programación?",
        options: [
            "Variable",
            "String (cadena de texto)",
            "Función",
            "Bucle"
        ],
        correct: 1
    },

    // NIVEL 2 – Web / APIs / Arquitecturas
    {
        explanation: "Una <strong>API</strong> (Interfaz de Programación de Aplicaciones) es como un <strong>mesero en un restaurante</strong>: tú le pides algo (solicitud), él va a la cocina (servidor), trae lo que pediste (respuesta) y tú no necesitas saber cómo se preparó la comida. Permite que diferentes programas se comuniquen entre sí.",
        question: "¿Qué es una API?",
        options: [
            "Un lenguaje de programación",
            "Una interfaz que permite a programas comunicarse entre sí",
            "Un tipo de base de datos",
            "Un error de programación"
        ],
        correct: 1
    },
    {
        explanation: "<strong>JSON</strong> (JavaScript Object Notation) es un formato ligero para intercambiar datos. Es fácil de leer y escribir para humanos, y fácil de parsear y generar para máquinas. Se usa mucho en APIs.",
        question: "¿Qué es JSON?",
        options: [
            "Un lenguaje de programación",
            "Un formato para intercambiar datos",
            "Un tipo de base de datos",
            "Un patrón de diseño"
        ],
        correct: 1
    },
    {
        explanation: "El <strong>patrón MVC</strong> (Modelo-Vista-Controlador) separa una aplicación en tres partes: los datos (Modelo), la interfaz (Vista) y la lógica (Controlador). Esto hace el código más organizado y mantenible.",
        question: "¿Qué es el patrón MVC?",
        options: [
            "Un tipo de base de datos",
            "Una forma de organizar código en tres partes",
            "Un lenguaje de programación",
            "Un formato de datos"
        ],
        correct: 1
    },
    {
        explanation: "El <strong>frontend</strong> es la parte de una aplicación que los usuarios ven e interactúan (interfaz). El <strong>backend</strong> es la parte que funciona en el servidor, maneja la lógica y los datos.",
        question: "¿Qué es el frontend?",
        options: [
            "La parte del servidor de una aplicación",
            "La parte que los usuarios ven e interactúan",
            "Un tipo de base de datos",
            "Un lenguaje de programación"
        ],
        correct: 1
    },
    {
        explanation: "El <strong>backend</strong> es la parte de una aplicación que funciona en el servidor, maneja la lógica de negocio, bases de datos y procesamiento. Los usuarios no lo ven directamente.",
        question: "¿Qué es el backend?",
        options: [
            "La interfaz de usuario de una aplicación",
            "La parte del servidor que maneja lógica y datos",
            "Un tipo de variable",
            "Un error de programación"
        ],
        correct: 1
    },
    {
        explanation: "Una <strong>base de datos</strong> es un sistema organizado para almacenar y gestionar información. Es como un archivador digital donde guardas datos de forma estructurada.",
        question: "¿Qué es una base de datos?",
        options: [
            "Un tipo de bucle",
            "Un sistema para almacenar y gestionar información",
            "Una función matemática",
            "Un operador de comparación"
        ],
        correct: 1
    },
    {
        explanation: "Un <strong>framework</strong> es un conjunto de herramientas y reglas que facilita el desarrollo de software. Proporciona una estructura base sobre la que construir tu aplicación.",
        question: "¿Qué es un framework en programación?",
        options: [
            "Un tipo de variable",
            "Un conjunto de herramientas para desarrollo",
            "Un error de código",
            "Un operador matemático"
        ],
        correct: 1
    },
    {
        explanation: "Un <strong>servidor</strong> es una computadora o programa que proporciona servicios a otras computadoras (clientes) en una red. Por ejemplo, sirve páginas web o procesa datos.",
        question: "¿Qué es un servidor?",
        options: [
            "Un tipo de variable",
            "Una computadora que proporciona servicios en red",
            "Un error de programación",
            "Un lenguaje de programación"
        ],
        correct: 1
    },
    {
        explanation: "Un <strong>cliente</strong> es un dispositivo o programa que solicita servicios a un servidor. Por ejemplo, tu navegador web es un cliente que solicita páginas a un servidor.",
        question: "¿Qué es un cliente en programación?",
        options: [
            "Un tipo de servidor",
            "Un dispositivo que solicita servicios a un servidor",
            "Un error de conexión",
            "Un lenguaje de programación"
        ],
        correct: 1
    },
    {
        explanation: "La <strong>programación orientada a objetos (POO)</strong> es un estilo de programación que organiza el código en 'objetos' que contienen datos y comportamientos.",
        question: "¿Qué es la programación orientada a objetos (POO)?",
        options: [
            "Un lenguaje de programación específico",
            "Un estilo de programación basado en objetos",
            "Un tipo de variable",
            "Un error común"
        ],
        correct: 1
    },

    // NIVEL 3 – Conceptos intermedios
    {
        explanation: "Un <strong>array</strong> (o arreglo) es una colección ordenada de elementos. Es como una lista donde puedes almacenar múltiples valores bajo un mismo nombre.",
        question: "¿Qué es un array?",
        options: [
            "Un tipo de bucle",
            "Una colección ordenada de elementos",
            "Un operador matemático",
            "Una condición"
        ],
        correct: 1
    },
    {
        explanation: "Un <strong>objeto</strong> es una colección de propiedades relacionadas. Cada propiedad tiene un nombre y un valor. Es como un contenedor para agrupar información relacionada.",
        question: "¿Qué es un objeto en programación?",
        options: [
            "Un error en el código",
            "Un tipo de bucle",
            "Una colección de propiedades relacionadas",
            "Un operador lógico"
        ],
        correct: 2
    },
    {
        explanation: "Un <strong>operador</strong> es un símbolo que realiza una operación entre valores. Por ejemplo, el operador '+' suma números o une textos.",
        question: "¿Qué es un operador en programación?",
        options: [
            "Una persona que programa",
            "Un tipo de variable",
            "Un símbolo que realiza una operación",
            "Un error de sintaxis"
        ],
        correct: 2
    },
    {
        explanation: "Los <strong>operadores de comparación</strong> (como ==, >, <) comparan dos valores y devuelven verdadero o falso. Se usan mucho en condicionales para tomar decisiones.",
        question: "¿Qué hacen los operadores de comparación?",
        options: [
            "Realizan operaciones matemáticas",
            "Almacenan datos en variables",
            "Comparan valores y devuelven verdadero o falso",
            "Definen funciones"
        ],
        correct: 2
    },
    {
        explanation: "La <strong>depuración (debugging)</strong> es el proceso de encontrar y corregir errores en el código. Es como ser detective de tu propio programa.",
        question: "¿Qué es la depuración (debugging)?",
        options: [
            "Un tipo de variable",
            "El proceso de encontrar y corregir errores",
            "Un lenguaje de programación",
            "Un framework"
        ],
        correct: 1
    },
    {
        explanation: "La <strong>sintaxis</strong> son las reglas gramaticales de un lenguaje de programación. Si no sigues la sintaxis correctamente, el programa no funcionará.",
        question: "¿Qué es la sintaxis en programación?",
        options: [
            "Un tipo de error",
            "Las reglas gramaticales de un lenguaje",
            "Una variable especial",
            "Un framework"
        ],
        correct: 1
    },
    {
        explanation: "Un <strong>compilador</strong> es un programa que traduce código de un lenguaje de programación a lenguaje máquina que la computadora puede entender directamente.",
        question: "¿Qué es un compilador?",
        options: [
            "Un tipo de variable",
            "Un programa que traduce código a lenguaje máquina",
            "Un error de programación",
            "Un framework"
        ],
        correct: 1
    },
    {
        explanation: "Un <strong>interprete</strong> es un programa que ejecuta código línea por línea, traduciéndolo a medida que se ejecuta, a diferencia de un compilador que traduce todo primero.",
        question: "¿Qué es un intérprete?",
        options: [
            "Un tipo de compilador",
            "Un programa que ejecuta código línea por línea",
            "Un error de sintaxis",
            "Un lenguaje de programación"
        ],
        correct: 1
    },
    {
        explanation: "Un <strong>IDE</strong> (Entorno de Desarrollo Integrado) es un programa que proporciona herramientas completas para escribir, probar y depurar código.",
        question: "¿Qué es un IDE?",
        options: [
            "Un tipo de variable",
            "Un entorno con herramientas para desarrollo",
            "Un error de programación",
            "Un lenguaje de programación"
        ],
        correct: 1
    },
    {
        explanation: "La <strong>recursión</strong> es cuando una función se llama a sí misma para resolver un problema. Es como un espejo que refleja otro espejo infinitamente.",
        question: "¿Qué es la recursión?",
        options: [
            "Un tipo de bucle",
            "Cuando una función se llama a sí misma",
            "Un error de programación",
            "Un operador matemático"
        ],
        correct: 1
    }
];

// Variables del juego
let currentQuestion = 0;
let score = 0;
let selectedOption = null;
let currentLevel = 1;
let levelScores = [0, 0, 0]; // Puntuación por nivel

// Elementos del DOM
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionElement = document.getElementById('question');
const explanationElement = document.getElementById('explanation');
const optionsElement = document.getElementById('options');
const progressElement = document.getElementById('progress');
const progressBar = document.getElementById('progress-bar');
const resultMessageElement = document.getElementById('result-message');
const resultIcon = document.getElementById('result-icon');
const scoreElement = document.getElementById('score');
const levelIndicator = document.getElementById('level');

// Elementos del modal
const levelFailModal = document.getElementById('level-fail-modal');
const failMessage = document.getElementById('fail-message');
const retryLevelBtn = document.getElementById('retry-level-btn');

// Event Listeners
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);
retryLevelBtn.addEventListener('click', () => {
    levelFailModal.classList.remove('active');
});

function startQuiz() {
    startScreen.classList.remove('active');
    quizScreen.classList.add('active');
    currentLevel = 1;
    showQuestion();
}

function showQuestion() {
    currentLevel = Math.floor(currentQuestion / 10) + 1;
    levelIndicator.textContent = `Nivel ${currentLevel}`;
    progressElement.textContent = `Pregunta ${currentQuestion + 1} de ${questions.length}`;
    progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;

    explanationElement.innerHTML = questions[currentQuestion].explanation;
    questionElement.textContent = questions[currentQuestion].question;
    optionsElement.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];

    questions[currentQuestion].options.forEach((option, index) => {
        const li = document.createElement('li');
        li.innerHTML = `<span class="option-letter">${letters[index]}</span> ${option}`;
        li.addEventListener('click', () => selectOption(li, index));
        optionsElement.appendChild(li);
    });

    selectedOption = null;
    nextBtn.disabled = true;
}

function selectOption(li, index) {
    const correctIndex = questions[currentQuestion].correct;
    const options = optionsElement.children;

    // Desactivar todas las opciones
    for (let opt of options) opt.style.pointerEvents = 'none';

    // Colorear según respuesta
    if (index === correctIndex) {
        li.style.backgroundColor = 'rgba(16, 185, 129, 0.2)';
        li.style.borderColor = 'var(--success)';
        li.classList.add('glow');
        score++;
        levelScores[currentLevel - 1]++;
    } else {
        li.style.backgroundColor = 'rgba(239, 68, 68, 0.2)';
        li.style.borderColor = 'var(--error)';
        options[correctIndex].style.backgroundColor = 'rgba(16, 185, 129, 0.2)';
        options[correctIndex].style.borderColor = 'var(--success)';
        options[correctIndex].classList.add('glow');
    }

    selectedOption = index;
    nextBtn.disabled = false;
}

function nextQuestion() {
    currentQuestion++;

    // Al completar cada nivel (cada 10 preguntas)
    if (currentQuestion % 10 === 0 && currentQuestion < questions.length) {
        const levelScore = levelScores[currentLevel - 1];
        if (levelScore < 6) {
            // Mostrar modal con imagen en lugar de alert
            failMessage.textContent = `No aprobaste el Nivel ${currentLevel}. Obtuviste ${levelScore}/10. Debes acertar al menos 6 de 10 para avanzar.`;
            levelFailModal.classList.add('active');
            currentQuestion -= 10; // vuelve al inicio del nivel
            levelScores[currentLevel - 1] = 0;
        } else {
            alert(`🎉 ¡Has aprobado el Nivel ${currentLevel} y desbloqueaste el Nivel ${currentLevel + 1}!`);
        }
    }

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizScreen.classList.remove('active');
    resultScreen.classList.add('active');
    scoreElement.textContent = `Puntuación: ${score} de ${questions.length}`;

    const percentage = (score / questions.length) * 100;
    if (percentage >= 80) {
        resultMessageElement.textContent = "¡Felicidades! Eres un programador brillante 💻✨";
        resultIcon.textContent = "🎉";
        resultIcon.classList.add('success');
        createConfetti();
    } else if (percentage >= 60) {
        resultMessageElement.textContent = "¡Buen trabajo! Vas por muy buen camino 🚀";
        resultIcon.textContent = "🌟";
        resultIcon.classList.add('warning');
    } else {
        resultMessageElement.textContent = "Sigue practicando, ¡tú puedes lograrlo! 💪";
        resultIcon.textContent = "📚";
        resultIcon.classList.add('improve');
    }
}

function createConfetti() {
    const colors = ['#8b5cf6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444'];
    const container = document.querySelector('.container');
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animation = `confetti-fall ${Math.random() * 3 + 2}s linear forwards`;
        confetti.style.animationDelay = Math.random() * 2 + 's';
        container.appendChild(confetti);
        setTimeout(() => confetti.remove(), 5000);
    }
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedOption = null;
    currentLevel = 1;
    levelScores = [0, 0, 0];
    resultIcon.classList.remove('success', 'warning', 'improve');
    resultScreen.classList.remove('active');
    startScreen.classList.add('active');
}