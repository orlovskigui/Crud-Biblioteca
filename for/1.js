const rl = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('N: ', (nStr) => {
    const A = +assert;
    for (let i = 1; i <= A; i++) {
        console.log(i);
    }
    rl.close();
});