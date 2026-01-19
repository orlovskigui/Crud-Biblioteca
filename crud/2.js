const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const emprestado = true;

let livros = [];
let proximoID = 1;


function perguntar(texto, callback){
    rl.question(texto, (resposta) => {
        callback(resposta);
    })
}

function acharLivroPorIndicePorId(id){
    for(let i = 0; i < livros.length; i++) {
        if (livros[i].id === id) {
            return i;
        }
    }
    return -1
}
for (let i = 0; i < livros.length; i++) {
    console.log("\n Cadastrar livros");

    perguntar("Titulo: ", (titulo) => {
      perguntar("Autor: ", (autor) => {
        perguntar("Ano: ", (anoStr) => {
            perguntar("Disponível: ", (disponível) => {
                titulo = titulo.trim();
                autor = autor.trim();
                const ano = Number(anoStr);
                disponível = disponível.trim().toUpperCase();

                if (!titulo || !autor || !disponível || Number.isNaN(ano)) {
                    console.log("ERROR: Dados errados")
                    return menu();
                }
                
                for (let i = 0; i < livros.length; i++) {
                    if (livros[i].disponível === emprestado) {
                        disponível = false;
                        console.log("ERRO: livro já emprestado")
                        return menu();
                    }
                }

                const livro = {
                    id: proximoID,
                    titulo: titulo,
                    autor: autor,
                    ano: ano,
                    disponível: disponível,
                }

                livro.push(livro)
                proximoID++

                console.log("livro cadastro com sucesso!! ID: ", livro.id);

                menu()
            })
        })
      })  
    })
}
function listaLivros(){
    console.log("LISTAR LIVROS");
    if(livros.length === 0) {
        console.log("Nenhum Livro cadastrado.");
        return menu()
    }
    for (let i = 0; i < livros.length; i++) {
        console.log("Livro cadastrado.");
        if (livro[i].disponível === emprestado) {
            disponível = false;
            console.log("Livro já emprestado");
            return menu()
        }
        const l = livros[i];
        console.log(
            "ID: ", l.id,
            "| Titulo: ", l.titulo,
            "| Autor: ", l.autor,
            "| Ano: ", l.ano,
            "| Disponivel: ", l.disponível
        )
    }
    menu()
}
function vizualizarLivro() {
    console.log("Vizualizar Livro")
    perguntar("Digite o ID: ", (idStr) => {
        const id = Number(idStr);
        if (Number.isNaN(id)) {
            console.log("Erro: ID invalido")
            return menu();
        }

        const posicao = acharLivroPorIndicePorId(id);

        if (posicao === -1) {
            console.log("Livro não encontrado");
            return menu();
        }

        const livro = livros[posicao];


        console.log(
            'ID: ', livro.id,
            '| Titulo: ', livro.titulo,
            '| Autor: ', livro.autor,
            '| Ano: ', livro.ano,
            '| Disponivel: ', livro.disponível
        )

        menu();

    });
}
function editarLivro() {
    console.log("editar Livro");

    perguntar("Digite o ID: ", (idStr) => {
        const id = Number(idStr);
        if (Number.isNaN(id)) {
            console.log("Erro: ID invalido")
            return menu();
        }

        const posicao = acharLivroPorIndicePorId(id);

        if(posicao === -1) {
            console.log("Livro não encontrado");
            return menu();
        }

        const livro = livros[posicao];

        perguntar(`Novo titulo(${livro.titulo})`, (novoTitulo) => {
            perguntar(`Novo autor(${livro.autor})`, (novoAutor) => {
                perguntar(`Novo ano(${livro.ano})`, (novoAno) => {
                        novoTitulo.trim();
                        if (novoTitulo) {
                            livro.titulo = novoTitulo;
                        }

                        novoAutor = novoAutor.trim();
                        if (novoAutor) {
                            livro.autor = novoAutor;
                        }

                        novoAno = novoAno.trim();
                        if (novoAno) {
                            const nAno = Number(novoAno);

                            if (Number.isNaN(nAno)) {
                                console.log("ERRO: Valor Errado");
                            }

                            livro.ano = novoAno;
                        }

                        console.log("Livro atualizado com sucesso!");
                        menu();
                })
            })
        })
    })
}
function deletarLivro(){
    console.log("Deletar livro");

    perguntar("Digite o ID: ", (idStr) => {
        const id = Number(idStr);
        if (Number.isNaN(id)) {
            console.log("Erro: ID invalido")
            return menu();
        }

        const posicao = acharLivroPorIndicePorId(id);

        if (posicao === -1) {
            console.log("livro não encontrado");
            return menu();
        }

        if(livros.emprestado === disponivel) {
            emprestimo = true;
            console.log("Livro já indisponivel");
            return menu()
        }

        livros.splice(posicao, 1);

        console.log("Deletado com sucesso");
        menu();
    })
}
function emprestarLivro() {
    console.log("Emprestar Livro");
    perguntar("ID do livro: ", (livroId) => {
        perguntar("Nome do aluno: ", (nomeAluno) => {
            perguntar("Dias: ", (diasStr) => {
                perguntar("Status: ", (status) => {
                    livroId = livroId.trim();
                    nomeAluno = nomeAluno.trim();
                    const dias = Number(diasStr);
                    status = status.trim().toUpperCase();
                    const ativo = true;
                    const finalizado = false;
                    if (livro.ativo === finalizado) {
                        ativo = false;
                        console.log("Livro finalizado");
                        return menu()
                    }



                    if (!nomeAluno || !status || Number.isNaN(dias) || Number.isNaN (livroId)) {
                        console.log("ERRO: Dados errados");
                        return menu();
                    }

                    for (let i = 0; i < livros.length; i++) {
                        if (livros[i].disponivel === emprestimo) {
                            disponivel = false;
                            console.log("ERRO: livro indisponivel")
                            return menu();
                        }
                    }

                    const livro = {
                        id: proximoID,
                        nomeAluno: nomeAluno,
                        livroId: livroId,
                        dias: dias,
                        status: ativo
                    }

                    livros.push(livro)
                    proximoID++

                    console.log("livro emprestado com sucesso!! ID: ", livro.id);

                    menu()
                })
            })
        })
    })
}

function devolverLivro () {
    console.log("Devolver livro");
    perguntar("Digite o ID invalido")
}