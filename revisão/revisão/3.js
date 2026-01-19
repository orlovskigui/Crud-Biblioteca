const numeros = ['7', '9', '10',];
let procurado = '7';

let encontrado = false;

for(let i = 0; i < numeros.length; i++) {
    if(numeros[i] === procurado) {
        encontrado = true;
        break;
    }
}

if(encontrado)
    console.log('Número encontrado: ', procurado);