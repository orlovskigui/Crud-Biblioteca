const nota = [7, 6.5, 8, 5, 9];

let soma = notas[0];

for (let i = 1; i < notas.length; i++) {
    soma = soma + notas[i];
}

const media = soma / nota.length;

if (media >= 6) {
    console.log('Aprovado');
} else {
    console.log('Reprovado');
}