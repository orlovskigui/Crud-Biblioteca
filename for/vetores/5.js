const valores = [0, 13, 24, 36, 84, 25, 86, 17, 98, 97, 10];
let validos = valores[0];

for (let i = 1; i < valores.length; i++) {
    if (valores[i] >= 0 && valores [i] <= 10) {
        validos++;

    }
}
console.log('Validos: ', validos);