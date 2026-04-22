let altura = Number(prompt("Digite sua altura em metros."));
//let para criar a variavel

if (isNaN(altura)) {
    alert("Valor invalido, digite um valido")
} else {
    if (altura <=1.40) {
        alert("Pode entrar no brinquedo.")
    } else {
        alert("Altura insuficiente")
    }
}