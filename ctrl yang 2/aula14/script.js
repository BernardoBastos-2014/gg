let pontos = 0;
let tempo = 30;
let alvo = 0;
let jogando = true;

function clicar(numero){
    if (jogando == false) {
        return;
    }
    if (numero == alvo) {
        pontos = pontos + 1;
        document.getElementById("pontos").textContent = pontos;
        sortearAlvo();
    }
}
function sortearAlvo() {
    document.getElementById("casa" + alvo).textContent = "🟦";
    alvo = Math.floor(Math.random() * 9);
    document.getElementById("casa" + alvo).textContent = "🎯";
}
sortearAlvo();



function estourar() {
document.getElementById("balão").src = "imagens/estouro.gif?" + Date.now();
setTimeout(voltar,1100);
}
function voltar() {
document.getElementById("balão").src = "imagens/balão.png";
}