const numeros = [10, 4, 8, 3];
let pares = numeros[0];

let impares = numeros [0];

let quantidade = numeros[0];

for(let i = 0; i < numeros.length; i++) {
    if(numeros [i] % 2 === 0) {
        pares = numeros[i];
    } else {
        impares = numeros[i];
    }

}
for(let i = 0; i < numeros.length; i++) {
    if(numeros[i] === quantidade) {
        quantidade++;
    } else {
        numeros[i] === quantidade;
        quantidade++;
    }
}
console.log('Pares: ', quantidade)
console.log('Impares: ', quantidade)