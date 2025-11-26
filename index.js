const elementoA = document.getElementById("elementoA");
const elementoB = document.getElementById("elementoB");
const elementoC = document.getElementById("elementoC");

function resaltarElemento() {
  elementoB.classList.add("resaltado");
  elementoC.classList.add("resaltado");
}

function quitarResaltado() {
  elementoB.classList.remove("resaltado");
  elementoC.classList.remove("resaltado");
}

elementoA.addEventListener("mouseenter", resaltarElemento);
elementoA.addEventListener("mouseleave", quitarResaltado);
