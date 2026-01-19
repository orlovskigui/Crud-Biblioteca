const rl = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('N: ', (aStr) => {
    const A = +aStr;
    let aux = 1;
    for (let i = 2; i <= A; i++) {
        aux = aux * i;
    }
    console.log("Fatorial: ", aux);
    rl.close();
});