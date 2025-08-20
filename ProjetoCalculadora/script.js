
const visor = document.querySelector('.resultado');
const botoes = document.querySelectorAll('.botao button');

let operandoAtual = ''; 
let operandoAnterior = ''; 
let operacao = undefined; 

// Função para limpar tudo e resetar a calculadora.
const limpar = () => {
    operandoAtual = '';
    operandoAnterior = '';
    operacao = undefined;
};

// Função para atualizar o que é mostrado no visor.
const atualizarVisor = () => {
    visor.innerText = operandoAtual === '' ? '0' : operandoAtual.replace('.', ',');
};

// Função para adicionar um número ao operando atual.
const adicionarNumero = (numero) => {
    if (numero === ',' && operandoAtual.includes(',')) return;
    operandoAtual = operandoAtual.toString() + numero.toString();
};

// Função chamada quando um botão de operação é clicado.
const escolherOperacao = (op) => {
    if (operandoAtual === '') return;
    if (operandoAnterior !== '') {
        calcular();
    }
    operacao = op;
    operandoAnterior = operandoAtual;
    operandoAtual = '';
};

// Função para executar o cálculo.
const calcular = () => {
    let calculo;
    const anterior = parseFloat(operandoAnterior.replace(',', '.'));
    const atual = parseFloat(operandoAtual.replace(',', '.'));

    if (isNaN(anterior) || isNaN(atual)) return;

    switch (operacao) {
        case '+':
            calculo = anterior + atual;
            break;
        case '-':
            calculo = anterior - atual;
            break;
        case 'x':
            calculo = anterior * atual;
            break;
        case '÷':
            if (atual === 0) { // Impede a divisão por zero
                alert("Erro: Divisão por zero!");
                limpar();
                return;
            }
            calculo = anterior / atual;
            break;
        default:
            return; 
    }

    operandoAtual = calculo.toString().replace('.', ',');
    operacao = undefined;
    operandoAnterior = '';
};

// Percorre cada botão que foi selecionado.
botoes.forEach(botao => {
    botao.addEventListener('click', () => {
        const valorBotao = botao.innerText;

        if ('0123456789,'.includes(valorBotao)) {
            adicionarNumero(valorBotao);
        } else if ('+-x÷'.includes(valorBotao)) {
            escolherOperacao(valorBotao);
        } else if (valorBotao === '=') {
            calcular();
        } else if (valorBotao === 'C') {
            limpar();
        } else if (valorBotao === '±') {
            if (operandoAtual === '') return;
            let numero = parseFloat(operandoAtual.replace(',', '.')) * -1;
            operandoAtual = numero.toString().replace('.', ',');
        } else if (valorBotao === '%') {
            if (operandoAtual === '') return;
            let numero = parseFloat(operandoAtual.replace(',', '.')) / 100;
            operandoAtual = numero.toString().replace('.', ',');
        }
        atualizarVisor();
    });
});
atualizarVisor();
