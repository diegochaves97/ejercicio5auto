let fondo = document.querySelector(".contenedorauto");
let llanta = document.querySelector(".rueda1");
let llanta2 = document.querySelector(".rueda2");
let luces = document.querySelector(".luces");
let polvo = document.querySelector(".polvo");
let animando = false



//funcion flecha para activar movimiento//
/*
const movimientos = () => { 
if (!animando) {
//activar animaciones
fondo.classList.add("fondomove")
    llanta.classList.add("rueda1-move")
    llanta2.classList.add("rueda1-move")
    luces.classList.remove("oculto")
    polvo.classList.remove("oculto")
    animando = true;
} else {
    //Desactivar animaciones
    fondo.classList.remove("fondomove")
    llanta.classList.remove("rueda1-move")
    llanta2.classList.remove("rueda1-move")
    luces.classList.add("oculto")
    polvo.classList.add("oculto")
    animando = false;
}
} 
*/
fondo.addEventListener("click", () => {
animando = !animando
if (!animando) {
//activar animaciones
             fondo.classList.add("fondomove")
    llanta.classList.add("rueda1-move")
    llanta2.classList.add("rueda1-move")
    luces.classList.remove("oculto")
    polvo.classList.remove("oculto")
} else {
 fondo.classList.remove("fondomove")
 llanta.classList.remove("rueda1-move")
llanta2.classList.remove("rueda1-move")
luces.classList.add("oculto")
polvo.classList.add("oculto")
}
})

/* function movimientos() {
    let control = true 
    while   (control) { 
        if (!animando) {
            //activar animaciones
             fondo.classList.add("fondomove")
    llanta.classList.add("rueda1-move")
    llanta2.classList.add("rueda1-move")
    luces.classList.remove("oculto")
    polvo.classList.remove("oculto")
    } else {
        //Desactivar animaciones
        fondo.classList.remove("fondomove")
    llanta.classList.remove("rueda1-move")
    llanta2.classList.remove("rueda1-move")
    luces.classList.add("oculto")
    polvo.classList.add("oculto")
    }
 animando = !animando
control = false //salir del while despues de ejecutar una vez

    }
} */


