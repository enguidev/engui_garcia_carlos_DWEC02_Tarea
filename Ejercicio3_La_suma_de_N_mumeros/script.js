// Recuperamos los elementos del html que necesitamos //

// Recuperamos el formulario del HTML
const formulario = document.getElementById("formulario_suma_de_n_numeros");

// Recuperamos el input numérico
const numero = document.getElementById("numero");

// Recuperamos el párrafo donde se mostrará el resultado
const resultado = document.getElementById("resultado");

// Capturamos el evento submit del formulario //
formulario.addEventListener("submit", function (event) {
  event.preventDefault(); // Prevenimos que la página se recargue

  // Quitamos los espacios si los hubiera
  const valor = numero.value.trim();

  // Convertimos el valor a número (puede ser decimal)
  const numeroFloat = Number(valor);

  /*
  Validación completa:
    - Si el campo está vacío
    - Si no es un número válido (isNaN)
    - Si no es un número entero (Number.isInteger)
    - Si es menor que 1
  Mostramos mensaje de error, asignamos al párrafo con 
  el id resultado la clase error para que lo muestre 
  con color de fuente roja y en negrita  y salimos de 
  la función
  */
  if (
    valor === "" ||
    isNaN(numeroFloat) ||
    !Number.isInteger(numeroFloat) ||
    numeroFloat < 1
  ) {
    resultado.innerText =
      "Por favor, debes introducir un número entero válido mayor o igual que 1.";
    resultado.classList.add("error");
    return;
  }

  // Parseamos a int el número del input (ya validado)
  const numeroInt = parseInt(valor, 10);

  // Sumatoria de N números (del 1 a N) por la fórmula de Gauss
  const sumatoria = (numeroInt * (numeroInt + 1)) / 2;

  // Mostramos el resultado en el párrafo
  resultado.innerText = `La suma de los números del 1 al ${numeroInt} es: ${sumatoria}`;
});

// Si el usuario modifica cualquier número
numero.addEventListener("input", () => {
  // Limpiamos el resultado
  resultado.innerText = "";

  // Quitamos la clase error al párrafo con id resultado
  resultado.classList.remove("error");
});
