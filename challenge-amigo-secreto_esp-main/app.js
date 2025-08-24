//AMIGO SECRETO by Mich

//boton aniadir
//creando arreglo para almacenar amigos
let guardarAmigo = [];
function agregarAmigo() {
  let nombreAmigo = document.getElementById("amigo").value;
  guardarAmigo.push(nombreAmigo);
  console.log(guardarAmigo);

  //limpiando input
  document.getElementById("amigo").value = "";
  mostrarAmigos();
  return;
}

//mostrando lista conforme se agregan amigos
function mostrarAmigos() {
  const lista = document.getElementById("listaAmigos");
  lista.innerHTML = "";

  //esta parte lo que hace es crear un elemento de lista conforme aniado un nombre
  guardarAmigo.forEach((nombre) => {
    const li = document.createElement("li");
    li.textContent = nombre;
    lista.appendChild(li);
  });
}

//boton sortear
//reordenando arreglo para devolver un valor aleatorio
//se pasa como parametro la lista de amigos para de ahi tomar cualquiera
function sortearAmigo() {
  let amigoSorteado = "";
  //creando alerta por si se quiere sortear sin aniadir amigos
  if (guardarAmigo.length === 0) alert("Agrega +1 amigo");
  //creando alerta por si se quiere aniadir solo un amigo
  else if (guardarAmigo.length === 1) {
    alert("Agrega +1 amigo");
  } else {
    //esta partea sortea usando la funcion math random propia de js y devuelve un nombre aleatorio
    const sorteo = Math.floor(Math.random() * guardarAmigo.length);
    //guardando el resultado en una variable global
    amigoSorteado = guardarAmigo[sorteo];
    // alert("El amigo secreto es: " + amigoSorteado);
  }
  mostrarSorteado(amigoSorteado);
  // return amigoSorteado;
}

//mostrando amigo secreto, obtenido del array
function mostrarSorteado(amigoSorteado) {
  const lista = document.getElementById("resultado");
  lista.innerHTML = "";

  //creando elemento de lista para mostrar amigo secreto
  const li = document.createElement("li");
  li.textContent = `Tu amigo secreto es: ${amigoSorteado}`;
  lista.appendChild(li);
}
