const rl = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('N: ', (nStr) =>{
    const N = +nStr;
    let soma = 0
    for (let i = 1; i <= N; ++i) {
        soma = soma + i;
        console.log("soma: ", soma);
        rl.close();
    }
});