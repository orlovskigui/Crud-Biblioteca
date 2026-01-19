let numero = 1234;
let invertido = 0;

while (numero > 0) {
    const ultimo = numero % 10;
    invertido = invertido * 10 + ultimo;
    numero = Math.floor(numero/10);
}

console.log('Invertido =', invertido);