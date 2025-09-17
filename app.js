let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

 console.log (numeroSecreto);

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
elementoHTML.innerHTML = texto;
    return;
}
function verificarIntento() { //para capturar lo ingresado
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
    
   
    if(numeroDeUsuario === numeroSecreto){
        asignarTextoElemento("p",`Acertaste el numero en ${intentos} ${(intentos === 1) ? "vez" : "veces"}`);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else {
        //el usuario no acerto.
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento("p","El numero secreto es Menor");
        } else {
            asignarTextoElemento("p","El numero secreto es Mayor");
        }
        intentos++;
        limpiarCaja();
    }
        
           
    return;
    
}

function limpiarCaja(){
    document.querySelector("#valorUsuario").value = "";

}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor (Math.random()*numeroMaximo)+1;
    //si el nuemro esta incluido en lista
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
 // si ya sorteamos todos los numero
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento("p","ya se sorteron todos los Numeros posibles");
    } else {
    
        if (listaNumerosSorteados.includes (numeroGenerado)){
            return generarNumeroSecreto();
        }else {
            listaNumerosSorteados.push(numeroGenerado)
            return numeroGenerado;
        }
}

}

function condicionesIniciales(){
    asignarTextoElemento("h1","Juego del numero secreto 2025");
    asignarTextoElemento("p",`Indica un numero de 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego(){
    //limpiar caja
    limpiarCaja();
    //indicar mensaje de intervalos de numero
   condicionesIniciales();

    //generar numero aleatorio
    //reinicilizar numero intentos
     
    //deshabiloita boton de nuevo juego
    document.querySelector("#reiniciar").setAttribute("disabled","true")
}

condicionesIniciales();