const numeros = [0, -10, -2, -3, 4, 5, 10];
let soma = 0;

for(let i = 1; i < numeros.length; i++) {
    if(numeros[i] > 0) {
        soma += numeros[i];
    }
}
console.log('Soma>: ', soma);