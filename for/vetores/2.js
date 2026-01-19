const preços = [4, 6, 9.8, 5];

let soma = preços[0];

for (let i = 1; i < preços.length; i++) {
    soma = soma + preços[i];
}

console.log("soma: ", soma);