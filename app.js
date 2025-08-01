// Array para almacenar los nombres ingresados
const listaDeAmigos = [];

// Función para agregar un amigo
function agregarAmigo() {
  const input = document.getElementById("amigo");
  const nombre = input.value.trim();

  // Validar si está vacío
  if (nombre === "") {
    alert("Por favor, ingresa un nombre válido.");
    return;
  }
  
  listaDeAmigos.push(nombre);  
  input.value = "";  
  mostrarLista();
}

// Función para mostrar la lista de amigos en pantalla
function mostrarLista() {
  const lista = document.getElementById("listaAmigos");
  lista.innerHTML = ""; // Limpiar la lista anterior

  listaDeAmigos.forEach((amigo, index) => {
    const li = document.createElement("li");
    li.textContent = `${index + 1}. ${amigo}`;
    lista.appendChild(li);
  });
}

// Función para sortear un amigo
function sortearAmigo() {
  const resultado = document.getElementById("resultado");

  // Validar si hay nombres
  if (listaDeAmigos.length === 0) {
    resultado.innerHTML = "<li>Agrega al menos un nombre antes de sortear.</li>";
    return;
  }

  // Elegir un nombre al azar
  const indiceAleatorio = Math.floor(Math.random() * listaDeAmigos.length);
  const amigoSorteado = listaDeAmigos[indiceAleatorio];

  // Mostrar el resultado
  resultado.innerHTML = `<li>🎉 El amigo secreto es: <strong>${amigoSorteado}</strong> 🎉</li>`;
}
