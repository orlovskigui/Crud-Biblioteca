const notas = [10, 6.7, 3, 7, 8, 9];
let soma = notas[0];

for (let i = 0; i < notas.length; i++) {
    soma += notas [i];
}

const medias = soma / notas.length;
let acimadamedia= 0;
for (let i = 0; i< notas.length; i++) {
    if (notas[i] > media) {
        acimadamedia++;
    }
}
    console.log('Acima da media: ', acimadamedia);
    