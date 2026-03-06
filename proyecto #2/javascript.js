const palabras = ["casa", "perro", "gato", "elefante"];
const palabra = palabras[Math.floor(Math.random() * palabras.length)];
let progreso = Array(palabra.length).fill("_");

document.querySelector("#output").innerHTML = progreso.join(" ");

document.querySelector("#calcular").addEventListener("click", () => {
    const letra = document.querySelector("#letra").value.toLowerCase();
    document.querySelector("#letra").value = "";
    document.querySelector("#letra").focus();

    if (letra === "") return; 

    let encontrada = false; 

    for (let i = 0; i < palabra.length; i++) {
        if (letra === palabra[i]) {
            progreso[i] = letra;
            encontrada = true; 
        }
    }

    
    if (!encontrada) {
        alert("¡Error! La letra '" + letra + "' no está en la palabra.");
    }

    document.querySelector("#output").innerHTML = progreso.join(" ");

    if (!progreso.includes("_")) {
        alert("¡Felicidades! Ganaste.");
        location.reload();
    }
});