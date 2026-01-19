const numeros = [1, 2, 3, 4, 5];

let soma = numeros[0];

for(let i = 1; i < numeros.length; i++) {
    while (soma >= 100) {
        soma += numeros[i];
        soma++;
    }
}
console.log('Soma: ', soma)