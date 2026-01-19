let i = 1;
let soma = 0;

while (i <= 20 ) {
    if (i % 2 === 0) {
        soma = soma + i;
    }
    i++;
}
console.log('Soma dos pares =', soma);