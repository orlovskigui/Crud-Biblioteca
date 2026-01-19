const rl = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('X: ', (aStr) => {
    rl.question('E: ', (bStr) => {
        const X = +aStr;
        const E = +bStr;
        let resultado = X * E * X;
        for (let i = 1; i <=X; ) {
            resultado = resultado = X * i
            console.log("Base: ", X, "Exporte: ", E, "Resultado: ", resultado, i);
            rl.close();         
        }
    });
});