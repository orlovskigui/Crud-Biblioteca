const { sourceMapsEnabled } = require('process');

const rl = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('N: ', (nStr) => {
    const N = +nStr;
    let soma = 0
    for (let i = 0; i <= N; i+=3){
        soma +=i
        console.log('Impar: ', soma);
        rl.close();
    }
});