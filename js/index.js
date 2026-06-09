const cajita = document.getElementById("cajita");
const boton = document.getElementById("boton");

async function obtenerUsuario() {

    const respuesta = await fetch("https://randomuser.me/api/");
    const data = await respuesta.json();

    const usuario = data.results[0];

    cajita.innerHTML = "";

    const imagen = document.createElement("img");
    imagen.src = usuario.picture.large;

    const nombre = document.createElement("h2");
    nombre.textContent = usuario.name.first + " " + usuario.name.last;

    const correo = document.createElement("p");
    correo.textContent = "Correo: " + usuario.email;

    const pais = document.createElement("p");
    pais.textContent = "País: " + usuario.location.country;

    cajita.appendChild(imagen);
    cajita.appendChild(nombre);
    cajita.appendChild(correo);
    cajita.appendChild(pais);
}

boton.addEventListener("click", obtenerUsuario);

obtenerUsuario();