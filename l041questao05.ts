let nota1, nota2, nota3, nota4, media: number;

console.log("informe a primeira nota");
nota1 = 7.5;
console.log("informe a segunda nota");
nota2 = 6;
console.log("informe a terceira nota");
nota3 = 3;
console.log("informe a quarta nota");
nota4 = 10;

media = (nota1 + nota2 + nota3 + nota4) / 4;

if (media >= 5) {
    console.log(`A sua media é ${media} e voce esta aprovado`);
} else {
    console.log(`a sua media é ${media} e voce esta reptovado`);
}
