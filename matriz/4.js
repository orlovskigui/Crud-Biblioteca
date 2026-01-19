const matriz = [
    [9, 5, 6], 
    [4, 9, 7],
    [1, 3, 2],
];

let maior = 0;

let menor = 0;

for(let i = 0; i < matriz.length; i++) {
    for (let j = 0; j < matriz[i].length; j++) {
        if (matriz[i][j] > maior) {
            maior = matriz[i][j];
        if (matriz [i][j] < menor)
            menor = matriz [i][j];
        }
    }
}
console.log("Maior: ", maior);
console.log("Menor: ", menor);