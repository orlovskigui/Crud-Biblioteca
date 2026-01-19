const temperatura = [10, 1.5, 3.5, 9, 7.3, 22, 34];

let maior = temperatura[0]
let menor = temperatura[0]

for (let i = 1; i < temperatura.length; i++) {
    if (temperatura[i] > maior) {
        maior = temperatura [i];
    } else {
        menor = temperatura [i]
    }
} if (temperatura > maior) {
    console.log('maior');
} else {
    console.log('menor');
}