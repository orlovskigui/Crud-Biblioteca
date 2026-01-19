const matriz = [
    [10, 5, 6], 
    [4, 9, 7],
    [11, 3, 2],
];

let pares = 0;

let impares = 0;

for (let i = 0; i < matriz.length; i++) {
    for (let j = 0; j < matriz[i].length; j++) {
        if (matriz[i][j] % 2 === 0) {
            pares++;
        } else {
            impares++;
        }
    }
}
console.log("Pares: ", pares);
console.log("Impares: ", impares);