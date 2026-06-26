let prestacao: number;
let valor: number = 450;
let taxa: number = 120;
let tempo: number = 3;

prestacao = valor + (valor * (taxa / 100)  * tempo);

console.log(`o valor da sua prestaçao é ${prestacao}`);