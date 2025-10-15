// Recuperamos los elementos del html que necesitamos //

// Recuperamos el formulario del HTML
const formulario = document.getElementById(
  "formulario_sumatoria_numeros_hasta_50"
);

// Recuperamos el input numérico
const inputNumero = document.getElementById("numero");

// Recuperamos el botón principal
const botonPrincipal = document.getElementById("button");

// Recuperamos el párrafo donde se mostrará el resultado
const resultado = document.getElementById("resultado");

// Variables globales que necesitaremos //
let suma = 0; // Suma de los números introducidos que iniciamos en 0
let contador = 0; // Contador de cantidad de números introducidos que iniciamos en 0

// Capturamos el evento submit del formulario //
formulario.addEventListener("submit", function (event) {
  event.preventDefault(); // Prevenimos que la página se recargue

  // Si el input está desactivado, ignoramos el envío
  if (inputNumero.disabled) return;

  // Convertimos a float el valor del input
  const numero = parseFloat(inputNumero.value);

  /* Validamos el número introducido
     Si es un número (aunque esta parte no es necesaria porque la controlamos en el input del html
     ya que lo pusimos de tipo number pero si quisiéramos controlarlo desde JS sería así) y menor o igual a 50
  */
  if (!isNaN(numero) && numero <= 50) {
    if (suma + numero > 50) {
      // Si la suma de los números acumulados es mayor a 50...

      // Mostramos el resultado
      resultado.innerText = `Total acumulado: ${suma}, Números introducidos: ${contador}`;
      resultado.classList.add("error");

      inputNumero.disabled = true; // Desactivamos el input para que no se puedan introducir más números
      botonPrincipal.disabled = true; // Desactivamos también el botón por seguridad

      // Creamos un botón para reiniciar el juego
      const botonReset = document.createElement("button");
      botonReset.innerText = "Volver a jugar";
      botonReset.id = "reiniciar"; // Usamos este id para aplicar estilos desde el CSS
      botonReset.type = "button"; // Evitamos que actúe como submit

      // Añadimos el botón debajo del resultado
      resultado.after(botonReset);

      // Evento para reiniciar valores
      botonReset.addEventListener("click", () => {
        suma = 0; // Reiniciamos la suma
        contador = 0; // Reiniciamos el contador
        inputNumero.disabled = false; // Activamos el input
        botonPrincipal.disabled = false; // Activamos el botón
        inputNumero.value = ""; // Limpiamos el campo
        resultado.innerText = ""; // Borramos el resultado anterior
        resultado.classList.remove("error"); // Quitamos la clase de error
        botonReset.remove(); // Eliminamos el botón de reinicio
      });
    } else {
      // Si la suma de los números no ha superado el límite de 50...

      suma += numero; // Hacemos la sumatoria
      contador++; // Incrementamos el contador

      // Mostramos el resultado actualizado en párrafo con id resultado del html
      resultado.innerText = `Total acumulado: ${suma}, Números introducidos: ${contador}`;
      resultado.classList.remove("error"); // Quitamos la clase error si existía
    }
  } else {
    // Si no introducimos un número válido...

    resultado.innerText =
      "Por favor, introduce un número válido y menor o igual a 50"; // Mostramos un mensaje de alerta al usuario
    resultado.classList.add("error"); // Añadimos la clase error
  }

  inputNumero.value = ""; // Limpiamos el campo tras cada intento
});
