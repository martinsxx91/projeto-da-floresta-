// Objeto contendo os textos e os botões de cada parte da história
const storySteps = {
    start: {
        text: "Um dia desses, dentro de um livro da biblioteca da escola, eu descobri uma carta antiga sobre uma cidade perdida, escondida por riquezas e belezas naturais. Nessa carta, a autora deixa algumas pistas para encontrar essa cidade e eu decidi segui-las!",
        choices: [
            { text: "Rio de Janeiro", next: "rio" },
            { text: "Pernambuco", next: "pernambuco" }
        ]
    },
    rio: {
        text: "Você viajou para o Rio de Janeiro. Subiu trilhas e explorou a Floresta da Tijuca, mas as pistas da carta não batiam com os mapas locais. Você encontrou belas paisagens, mas nenhuma cidade perdida.",
        choices: [
            { text: "Recomeçar", next: "start" }
        ]
    },
    pernambuco: {
        text: "Ao desembarcar em Pernambuco, as coordenadas da carta antiga começam a fazer sentido. O clima é tropical e os moradores locais falam sobre antigas lendas nas matas densas. O que você faz?",
        choices: [
            { text: "Falar com os moradores", next: "moradores" },
            { text: "Investigar as ruínas antigas", next: "ruinas" }
        ]
    },
    moradores: {
        text: "Os moradores foram muito gentis e te indicaram um museu histórico na cidade. Você aprendeu muito sobre o passado da região, mas a pista para a cidade misteriosa esfriou.",
        choices: [
            { text: "Recomeçar", next: "start" }
        ]
    },
    ruinas: {
        text: "Você decide adentrar a floresta e encontra ruínas cobertas por trepadeiras. Ao limpar uma parede de pedra, você descobre uma sequência exata de símbolos que bate com a carta!",
        choices: [
            { text: "Voltar para a cidade", next: "start" },
            // Este é o botão secreto que surge apenas neste caminho específico
            { text: "✨ Entrar na Passagem Secreta ✨", next: "finalSecreto", isSecret: true }
        ]
    },
    finalSecreto: {
        text: "PARABÉNS! Ao acionar os símbolos na ordem correta, a parede de pedra desliza, revelando a entrada para a lendária Cidade Perdida, iluminada por cristais e cheia de relíquias intocadas. Você fez história!",
        choices: [
            { text: "Jogar Novamente", next: "start" }
        ]
    }
};

function goToStep(stepKey) {
    const step = storySteps[stepKey];
    
    // Atualiza o texto da tela
    document.getElementById("story-text").textContent = step.text;
    
    // Limpa os botões anteriores
    const choicesContainer = document.getElementById("choices");
    choicesContainer.innerHTML = "";
    
    // Cria os novos botões baseados no passo atual
    step.choices.forEach(choice => {
        const button = document.createElement("button");
        button.textContent = choice.text;
        button.classList.add("btn");
        
        // Se for a escolha do final secreto, adiciona uma classe visual chamativa
        if (choice.isSecret) {
            button.classList.add("btn-secret");
        }
        
        button.onclick = () => goToStep(choice.next);
        choicesContainer.appendChild(button);
    });
}