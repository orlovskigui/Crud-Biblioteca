const rl = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('N: ', (nStr) => {
    const N = +nStr;
    for (let i = -1; i <= N; i++) {
        console.log(i);
        rl.close();
    }
});