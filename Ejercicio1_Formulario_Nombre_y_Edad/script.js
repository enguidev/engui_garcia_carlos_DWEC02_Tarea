// Recuperamos los elementos del html que necesitamos //

// Recuperamos el formulario del html
const formulario = document.getElementById("formulario_nombre_y_edad");
// Recuperamos los valores de los 2 inputs del nombre y de la edad
const nombre = document.getElementById("nombreDeUsuario");
const edad = document.getElementById("edadDelUsuario");

// Recuperamos el párrafo donde se mostrará el resultado
const resultado = document.getElementById("resultado");

// Capturamos el evento submit del dicho formulario //
formulario.addEventListener("submit", function (event) {
  // Prevenimos que la página se recargue
  event.preventDefault();

  // parseamos a int la edad del formulario
  const edadInt = parseInt(edad.value);

  // Condicional si es mayor o menor según su edad
  const mayorOMenorDeEdad = edadInt >= 18 ? "mayor" : "menor";

  // Si el usuario introduce 1, el resultado es en singular (año)
  const singularOPlural = edadInt === 1 ? "año" : "años";

  // Mostramos el resultado en el párrafo que tenemos
  resultado.innerText = `Hola ${nombre.value}, tienes ${edad.value} ${singularOPlural}, eres ${mayorOMenorDeEdad} de edad.`;
});

// Si cambia la entrada del input nombre
nombre.addEventListener("input", () => {
  // Limpiamos el texto del párrafo resultado
  resultado.innerText = "";
});

// Si cambia la entrada del input edad
edad.addEventListener("input", () => {
  // Limpiamos el texto del párrafo resultado
  resultado.innerText = "";
});
