// Recuperamos el formulario del HTML
const formulario = document.getElementById("formulario_generador_de_tablas");

// Recuperamos el input numérico
const inputNumero = document.getElementById("numero");

// Recuperamos el contenedor (div) donde se mostrará la/s tabla/s
const contenedorTablas = document.getElementById("tablas");

// Capturamos el evento submit del formulario //
formulario.addEventListener("submit", function (event) {
  event.preventDefault(); // Prevenimos que la página se recargue

  // Convertimos a int el valor del input
  const numeroInt = parseInt(inputNumero.value);

  // Validamos que el número sea válido y mayor o igual a 1
  if (isNaN(numeroInt) || numeroInt < 1) {
    alert("Por favor, introduce un número válido mayor o igual a 1.");
    return;
  }

  // limpiamos el contenido previo
  contenedorTablas.innerText = "";

  // Recorremos desde el 1 hasta el número introducido
  for (let i = 1; i <= numeroInt; i++) {
    // Creamos una div para cada tabla.
    let tabla = document.createElement("div");

    // Le añadimos la clase "tabla"
    tabla.classList.add("tabla");

    /* Añadimos el título de la tabla al div */
    tabla.innerHTML = `<h2>Tabla del ${i}</h2>`;

    // Creamos las líneas de la tabla y las añadimos al div. 10 líneas por tabla.
    for (let j = 1; j <= 10; j++) {
      let resultado = i * j;
      // Creamos una parrafo para cada número de la tabla.
      let linea = document.createElement("p");

      // Añadimos el texto de la línea al párrafo.
      linea.textContent = `${i} x ${j} = ${resultado}`;

      // Lo añadimos al div.
      tabla.appendChild(linea);
    }

    // Añadimos la tabla al contenedor principal
    contenedorTablas.appendChild(tabla);
  }
});
