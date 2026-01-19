const nomes = ['pedro', 'jonas', 'neymar',];
let procurado = 'neymar';

let encontrado = false;

for(let i = 0; i < nomes.length; i++) {
    if(nomes[i] === procurado) {
        encontrado = true;
        break;
    }
}
if(encontrado) {
    console.log('Nome encontrado');
} else {
    console.log('Nomes não encontrado')
}