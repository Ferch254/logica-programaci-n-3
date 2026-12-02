//El factorial es la multiplicación de un número entero positivo por todos los números enteros positivos menores que él. Por ejemplo, el factorial de 5 (denotado como 5!) es 5 * 4 * 3 * 2 * 1 = 120.


let entrada = prompt("Ingrese un número entero positivo para calcular su factorial:");
//vwerificación para asegurarse de que el usuario ingrese un número 
let numero = Number(entrada);
if (isNaN(numero)) {
    return "Por favor, ingrese un número válido.";
}


n = prompt("Ingrese un número entero positivo para calcular su factorial:");


function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}   

function calcularFactorial(n){
    if (n < 0){
        return "Ingresa un número positivo,aún no sé como calcular el factorial de un número negativo";
        
    }
}