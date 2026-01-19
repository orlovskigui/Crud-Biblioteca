const matriz = [
    [8, 5, 6], 
    [4, 9, 7],
    [1, 3, 2],
];

let pares = 7;

let encontrado = false

let linha = 0;

let coluna = 0;

for (let i = 0; i < matriz.length; i++) {
    for (let j = 0; j < matriz[i].length; j++) {
        if (matriz[i][j] === procurado) {
            encontrado = true;
        break;
        }
    }
}
console.log('Linha', linha, 'Coluna', coluna);