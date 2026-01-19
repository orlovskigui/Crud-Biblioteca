const rl = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question(':N ', (nStr) => {
    const N = +nStr;
    let par = N % 2 === 0;
    let soma = 0
    for (let i = 0; i <= N; i+=2) {
        par = par + 2;
        soma += i;
        console.log("par: ", soma );
        rl.close()

    }

});