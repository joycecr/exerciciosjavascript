var num = 5;
switch (num) {
    case 1:
     var day = `Domingo`;
     break;
    case 2:
     var day = `Segunda-feira`;
     break;
    case 3:
     var day = `Terça-feira`;
     break;
    case 4:
    var day = `Quarta-feira`;
    break;
    case 5:
    var day = `Quinta-feira`;
    break;
    case 6:
    var day = `Sexta-feira`;
    break;
    case 7:
    var day = `Sabado`;
    break;
    default:
    var day = `Número digitado não corresponde a nenhum dia da semana.`;
    break;    
}
console.log(`o número ${num} corresponde a: ${day}`);