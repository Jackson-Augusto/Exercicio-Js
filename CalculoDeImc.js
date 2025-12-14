function calcularIMC() {

// ENTRADA
let peso = document.getElementById("peso").value;
let altura = document.getElementById("altura").value.replace(",",".");  // substitui a virgula por ponto caso o usuario coloque a virgula

if (altura > 5){
    altura = altura / 100;  // converte a altura para metros caso o usuario coloque em centimetros essa desgraça
}
// PRECESSAMENTO
let imc = peso / (altura **2);


// classificações do imc
let classificaçao = 
imc < 18.5 ? "Abaixo do peso" :
imc < 25 ? "Peso normal" :
imc < 30 ? "sobrepeso" :
imc < 35 ? "Obesidade grau 1" :
imc < 40 ? "Obesidade grau 2" :
            "Obesidade grau 3" ;

// SAÍDA
document.getElementById("resultadoFinal").innerHTML = `Seu IMC é: <strong> ${imc.toFixed(2)}</strong>  <br> Classificação: <strong>${classificaçao}</strong>` ;
}