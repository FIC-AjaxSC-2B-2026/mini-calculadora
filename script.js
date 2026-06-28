const visor = document.getElementById('visor');

function adicionarValor(valor) {
    visor.value += valor;
}

function limparVisor() {
    visor.value = '';
}

function apagarUltimo() {
    visor.value = visor.value.slice(0, -1);
}

function calcularResultado() {
    try {
        visor.value = eval(visor.value);
    } catch (erro) {
        visor.value = '';
        alert('Formato usado inválido. Por favor, insira uma expressão válida.');
    }
}
