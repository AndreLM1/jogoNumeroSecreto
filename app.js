// Declaracao do vetor 
let listaNumSecreto = [];
// dica de numero maximo para o usuario chutar
let numMaximo = 10;
// Variavel que recebe a funcao de gerar numeros aleatorios 
let numSecreto= gerarNumAleatorio();


// Numero de tentativas
// Se declarar tentavias dentro da função, toda vez que ela for chamada a variável tentativa irá sempre receber 1
let tentativas = 1;


// Declaracao das Funcoes
function verificarChute(){
    // Recebe o valor do input do HTML
    let chute = document.querySelector('input').value;
    console.log(numSecreto);
    
    // Verifica se o usuario chutou o numero correto
    if (chute == numSecreto){
        // Altera o campo h1 do html
        exibirTextoNaTela('h1', 'Acertou!');
        // Verifica se houver mais de uma tentativa, para ter concordância nominal
        let palavraTentativas= tentativas>1 ? 'tenativas':'tentativa';
        // HTML pode não entender o template string, por tanto, passar um parâmetro contendo o template
        let mensagemTentativa= `Acertou com ${tentativas} ${palavraTentativas}`;
        exibirTextoNaTela('p',mensagemTentativa);

        // Remover o atributo do HTML (atributo disabled)
        let reinicia = document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
       if(chute < numSecreto){
        exibirTextoNaTela('p',`O número secreto é maior que ${chute}`); 
       } else{
        exibirTextoNaTela('p',`O número secreto é menor que ${chute}`);
       }
       limparCampos();
       tentativas ++;      
    }
     
}

// Funcao para acessar os campos e alterar seus conteudos 
function exibirTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}



function exibirMensagemInicial(){
    // Chamando a funcao e indicando os parametros
    // exibirTextoNaTela(tag, texto)
    exibirTextoNaTela('h1','Jogo da Adivinhação');
    exibirTextoNaTela('p',`Chute um número de 0 a ${numMaximo}`);
}

// Chamando a funcao so para o js ler ela
exibirMensagemInicial();

function limparCampos(){
    chute = document.querySelector('input');
    // Altera o valor do campo input
    chute.value= '';
}

 
function novoJogo(){
    // Chama funcao limpa campo
    limparCampos();
    numSecreto = gerarNumAleatorio();
    // Reseta as tentativas
    tentativas = 1;
    // Chama a funcao mensagem
    exibirMensagemInicial();
    // Deixa o botao reiniciar indvisivel
    document.getElementById('reiniciar').setAttribute('disabled', true);    
}



// Funcao para gerar num aleatorio
function gerarNumAleatorio(){
    // Cria numero aleatorio
    let numAleatorio= parseInt(Math.random() * numMaximo + 1);

    // Verifica se a lista atingiu o tamanho máximo
    if (listaNumSecreto.length == numMaximo){
        // Limpa a lista
        listaNumSecreto=[];
        console.log(listaNumSecreto)
    }
    // Se o numero aleatorio tive no vetor, ele gera outro num    
    if(listaNumSecreto.includes(numAleatorio)){
        // Recursao -> Funcao chamando ela mesma
        return gerarNumAleatorio();
    }else{
        // Adiciona o numero no final da lista
        listaNumSecreto.push(numAleatorio);
        console.log(listaNumSecreto);
        return numAleatorio;
    }
}

