const notas = [1, 2, 3, 4, 5,];

let maior = notas[0];

let menor = notas[0];

for(let i = 1; i < notas.length; i++) {

    if (notas[i] > maior) {
    maior = notas[i];
    }
    if(notas[i] < menor) {
        menor = notas[i]; 
    }
}
console.log('Maior: ', maior)
console.log('Menor: ', menor)