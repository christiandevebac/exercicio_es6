const alunos = [
    { nome: 'Ana', nota: 8.5 },
    { nome: 'Bruno', nota: 5.0 },
    { nome: 'Carlos', nota: 6.0 },
    { nome: 'Daniela', nota: 9.2 },
    { nome: 'Eduardo', nota: 4.5 },
    { nome: 'Fernanda', nota: 7.0 }
];

const filtrarAprovados = (listaDeAlunos) => {
    return listaDeAlunos.filter((aluno) => aluno.nota >= 6);
};

const alunosAprovados = filtrarAprovados(alunos);

console.log('Alunos aprovados (nota >= 6):');
console.log(alunosAprovados);
