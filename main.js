const nota1sem=[], nota2sem=[], media=[], nome=[];
let contador=0, qtdAluno;

qtdAluno = Number(prompt("Quantos alunos estão cadastrados?"))
do {
nome[contador] = prompt("Digite seu nome");
nota1sem[contador] = Number(prompt("Informe sua primeira nota"));
nota2sem[contador] = Number(prompt("Informe sua segunda nota"));
media[contador] = (nota1sem[contador] + nota2sem[contador]) / 2;
contador++;
} while (contador != qtdAluno);

do {
    alert("Nome do aluno:" + nome[contador] + "\n Média" + media[contador]);
    contador++;
} while (contador!=qtdAluno);
