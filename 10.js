let numero = 12345;
let digito = 0;

while (numero > 0) {
    numero = Math.floor(numero/10)
    digito = digito + 1;
}
console.log("Quantidade de digitos" , digito);