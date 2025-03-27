notaAleatoria = () => {return Math.floor(Math.random() * 11)}

const tabelaDeAlunos = [
    {nome: "Márcio", nota: notaAleatoria()},
    {nome: "Paula", nota: notaAleatoria()},
    {nome: "Maria", nota: notaAleatoria()},
    {nome: "José", nota: notaAleatoria()}
]

function retornaAprovados(){
    const alunosAprovados = tabelaDeAlunos.filter(aluno => aluno.nota >= 6);

    if (alunosAprovados.length > 0){
        alunosAprovados.forEach(aluno => {
            console.log(`${aluno.nome} foi aprovado, nota: ${aluno.nota}`);
        })
    } else {
        console.log("Nenhum aluno atingiu a média 6");
    }
}

console.log(tabelaDeAlunos);
retornaAprovados();