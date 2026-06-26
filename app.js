alert('Boas vindas ao jogo do número secreto!');
let numeroMaximo = 5000;
let numeroSecreto = parseInt(Math.random() * numeroMaximo + 1);
console.log(numeroSecreto);
let chute;
let tentativas = 1;

//enquanto chute não for igual ao numero secreto
while (chute != numeroSecreto) {
    chute = prompt(`Escolha um número entre 1 e ${numeroMaximo}`);
//se chute for igual ao número secreto
    if (chute == numeroSecreto) {
    } else {
        if (numeroSecreto > chute) {
            alert(`O numero é maior que ${chute}`);
        } else {
            alert(`O numero é menor que ${chute}`);
        }
        //tentativas = tentativas + 1;
        tentativas ++;
    }
}

let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa'
alert(`isso aí, voce acertou! o número é ${numeroSecreto} com ${tentativas} ${palavraTentativa}`);