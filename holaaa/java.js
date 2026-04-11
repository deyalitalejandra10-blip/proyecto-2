const palabras = ["casa", "perro", "gato", "elefante"];
const palabra = palabras[Math.floor(Math.random() * palabras.length)];
let progreso = Array(palabra.length).fill("_");
let intentos = 6; 


document.querySelector("#output").innerHTML = progreso.join(" ");

document.querySelector("#calcular").addEventListener("click", () => {
    const inputLetra = document.querySelector("#letra");
    const letra = inputLetra.value.toLowerCase();
    
    
    inputLetra.value = "";
    inputLetra.focus();


    if (letra === "" || letra.length > 1) {
        alert("Por favor, introduce solo una letra.");
        return;
    }

    let encontrada = false; 

    
    for (let i = 0; i < palabra.length; i++) {
        if (letra === palabra[i]) {
            progreso[i] = letra;
            encontrada = true; 
        }
    }

    
    if (!encontrada) {
        intentos--;
        alert("¡Error! La letra '" + letra + "' no está. Te quedan " + intentos + " intentos.");
    }

    document.querySelector("#output").innerHTML = progreso.join(" ");


    if (!progreso.includes("_")) {
        alert("¡Felicidades! Ganaste. La palabra era: " + palabra.toUpperCase());
        location.reload();
    } 
    
    
    if (intentos <= 0) {
        alert("¡GAME OVER! Te has quedado sin vidas. La palabra era: " + palabra.toUpperCase());
        location.reload();
    }
});