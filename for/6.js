const rl = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('N: ', (aStr) => {
    const N = +aStr;
    let multiplicador = 1
    for (let i = 1; i <= N; i++) {
        multiplicador = multiplicador * i;
        console.log("Multiplicação: ", multiplicador, "x", i);
        rl,close();
    }
});