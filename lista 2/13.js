let compras = 0;

while(compras < 10) {
    let desconto = 0
    while(desconto < 5) {
        desconto = desconto + 1;
        compras++;
        console.log("compras: ", compras, "desconto: ", desconto);
    }
}