// Recuperamos los elementos del HTML que necesitamos //

// Recuperamos el formulario del HTML
const formulario = document.getElementById("formulario_mayor_de_tres");

// Recuperamos los tres inputs numéricos
const numero1 = document.getElementById("numero1");
const numero2 = document.getElementById("numero2");
const numero3 = document.getElementById("numero3");

// Recuperamos el párrafo donde se mostrará el resultado
const resultado = document.getElementById("resultado");

// Capturamos el evento submit del formulario
formulario.addEventListener("submit", function (event) {
  // Prevenimos que la página se recargue
  event.preventDefault();

  // Convertimos los valores a número decimal
  const numero1Float = parseFloat(numero1.value);
  const numero2Float = parseFloat(numero2.value);
  const numero3Float = parseFloat(numero3.value);

  // Calculamos el mayor de los tres
  const mayor = Math.max(numero1Float, numero2Float, numero3Float);

  // Mostramos el resultado en una sola línea y en el párrafo para ello
  resultado.innerText = `El número mayor entre ${numero1Float}, ${numero2Float} y ${numero3Float} es: ${mayor}`;
});

// Si el usuario modifica cualquier número, limpiamos el resultado
numero1.addEventListener("input", () => {
  resultado.innerText = "";
});
numero2.addEventListener("input", () => {
  resultado.innerText = "";
});
numero3.addEventListener("input", () => {
  resultado.innerText = "";
});
