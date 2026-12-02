//El factorial es la multiplicación de un número entero positivo por todos los números enteros positivos menores que él. Por ejemplo, el factorial de 5 (denotado como 5!) es 5 * 4 * 3 * 2 * 1 = 120.
function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}   
console.log("Bienvenido al programa de cálculo de factoriales.");
console.log("Ingresa un número entero positivo para calcular su factorial.");
let entrada = input("Ingrese un número: ");

//vwerificación para asegurarse de que el usuario ingrese un número 
let numero = Number(entrada);
if (isNaN(numero)) {
    return "Por favor, ingrese un número válido.";
}else if (numero < 0) {
    return "Por favor, ingrese un número entero positivo.";
}else {
    let resultado = factorial(numero);
    console.log(`El factorial de ${numero} es: ${resultado}`);
}
