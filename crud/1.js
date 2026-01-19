const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

let carros = [];
let id = 1;

function perguntar(texto, callback){
    rl.question(texto, callback);
}

function acharIndicePorId(id){
    for (let i = 0; i < carros.length; i++){
        if(carros[i].id)
    }
}

function cadastrarCarro(){
    console.log("\nCadastrar Carro");
    
    perguntar("Marca: ", (marca) => {
        perguntar("Modelo: ", (modelo) => {
            perguntar("Ano: ", (anoStr) => {
                perguntar("Placa: ", (placa) => {

                    marca = marca.trim();
                    modelo = modelo.trim();
                    placa = placa.trim().toupperCase();
                    const ano = Number(anoStr);

                    if (!marca || !modelo || !placa || Number.isNaN(ano)) {
                        console.log("ERRO: Dados inválidos!");
                        return menu();
                    }

                    for (let i = 0; i < carros.length; i++) {
                        if (carros[i].placas === placa) {
                            console.log("ERRO: Placa já cadastrada!");
                            return menu();
                        }
                    }

                    const carro = {
                        id : id++,
                        marca: marca,
                        modelo: modelo,
                        ano: ano,
                        placa: placa,
                    }

                    carros.push(carro)
                    id++
                    console.log("carro cadastrado com sucesso! ID: ", carro.id);

                    menu();
                });
            });
        });
    });
}

function listarCarro(){
if (carros.length === 0) {
    console.log("Nenhum carro cadastrado.");
    return menu();
}

for(let i = 0; i < carros.length; i++){
    const c = carros[i];
    console.log(
        "ID: ", c.id,
        "| Marca: ", c.marca,
        "| Modelo: ", c.modelo,
        "| Ano: ", c.ano,
        "| Placa: ", c.placa,
    ) 
 }

 menu();
}
function deletarCarro() {
    console.log("Deletar Carro");

    perguntar("Digite o ID: ", (idStr) => {
        const id = Number()
    })
}

function mostrarMenu(){
    console.log("\n===============");
    console.log("CRUD - LOCADORA DE CARROS");
    console.log("========");
    console.log("1) Cadastrar carro");
    console.log("2) Listar carros");
    console.log("3) Editar um carro");
    console.log("4) Deletar um carro");
    console.log("0) Sair");
    console.log("===========");
}

function menu (){
    mostrarMenu
}