let nota1, nota2, media, nome;

nome = prompt("Digite seu nome");

nota1 = Number(prompt("Informe sua primeira nota"));
nota2 = Number(prompt("Informe sua segunda nota"));


media = (nota1 + nota2) / 2;

alert(
    "Nota 1: " + nota1 +
    " | Nota 2: " + nota2 +
    "| Média: " + media
);