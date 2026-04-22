let numUm = Number(prompt("Insira seu número"));

if (isNaN(numUm)){
    alert("Digite corretamente o número")
}else{
// Usei o isNaN para verificar o valor que eu quero.
    if (numUm %2 == 0){
        alert(`${numUm} O numero é par`);
    }else{ 
        alert(`${numUm} O número é impar`);

    }
}
// O Number eu usei para guardar o número
// O alert eu usei para ter a caixa de dialogo.