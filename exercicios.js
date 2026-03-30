// function cumprimentar() {
//     console.log("oi");
// }

// export {cumprimentar};

// function maiorValor(numeros) {
//     let maior = Number.MIN_VALUE;
//     let menor = Number.MAX_VALUE;

//     for (let i = 0; i < 4; i++){
        
        
//         if(numeros[i] > maior){
//         maior = numeros[i]
//         }
//         if(numeros[i] < menor){
//         menor = numeros[i];
//         } 
        
//     }
//    console.log("o maior numero é " + maior)
//     console.log("o menor numero é " + menor)
    
// }

// export {maiorValor};


function pares(numeros) {
    for (let numero of numeros) {
        if (numero % 2 === 0) {
            console.log("Número par: " + numero);
        } else {
            console.log("Número ímpar: " + numero);
        }
    }
}

export {pares}