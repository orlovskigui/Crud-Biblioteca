const precos = [10.5, 22.3, 42, 76, 54, 32, 26, 3];

let menor = precos[0];
let indice = 0;

for (let i = 1; i < precos.length; i++) {
    if (precos[i] < menor) {
        menor = precos[i];
        indice = i;
    }
}
console.log('Menor: ', menor);
console.log('indice: ', indice);