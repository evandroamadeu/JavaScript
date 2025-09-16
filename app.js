// Cria o alerta
alert('Seja bem vindo ao jogo de adivinhacao!');

//define a faixa em que o jogo ira começar
let NumeroMaximo = 10;

    // Guarda o numero secreto
    let numeroSecreto = parseInt(Math.random() * NumeroMaximo + 1);

    // Guarda o numero informado pelo usuario
    let chute;
    let tentativas = 1;
   // Quando?
    while (chute != numeroSecreto) {
        // Pede o numero ao usuario
        chute = prompt('Digite um numero entre 0 e' + NumeroMaximo);
    // cria a verificacao
    if (chute == numeroSecreto) {
        break   
    } else {
        if (chute > numeroSecreto) {
            //criando dica
            alert('O numero secreto é menor que ' + chute);
            } else {
                alert('O numero secreto é maior que ' + chute);
                    }
        tentativas++;
        }   
    }
    let palavraTentativas = tentativas == 1 ? 'vez' : 'vezes';
        alert(`Parabens voce acertou o numero secreto é ${numeroSecreto} e tentou ${tentativas} ${palavraTentativas}`);

