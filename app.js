//let h2 = document.querySelector('h2');
//h2.innerHTML = 'Has agregado una nueva canción!';
let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados= [];
let numeroMaximo = 10;
console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto) {
let elementoHTML = document.querySelector(elemento);
elementoHTML.innerHTML = texto;
return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    //console.log(typeof(numeroDeUsuario));
    //console.log(numeroSecreto);
    //console.log(typeof(numeroSecreto));
    //console.log(numeroDeUsuario);
    //console.log(numeroDeUsuario === numeroSecreto);
    console.log(intentos);
    if(numeroDeUsuario === numeroSecreto){

        asignarTextoElemento('p', `Acertaste el numero ${intentos} ${(intentos === 1) ? 'vez' : 'veces' }`);
        document.getElementById('reiniciar').removeAttribute('disabled');
        // El usuario no acerto
    } else { 
        if (numeroDeUsuario > numeroSecreto){
    asignarTextoElemento('p', 'El numero secreto es menor');
    } else {
        asignarTextoElemento('p', 'El numero secreto es mayor');
    }
    intentos++;
    limpiarCaja();
    }
    return;
    }
function limpiarCaja() {
 document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
let numeroGenerado = Math.floor(Math.random()*10)+1;
console.log(numeroGenerado);
console.log(listaNumerosSorteados);
//si ya sorteamos todo los numeros
if (listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento('p','Ya se sortearon todo los numeros posibles');
}else {
    //Si el numero generado esta incluido en la operacion en la lista
         if (listaNumerosSorteados.includes(numeroGenerado)){
         return generarNumeroSecreto();
        }else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales(){

asignarTextoElemento('h1', 'Juego del número secreto');
asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`);
numeroSecreto = generarNumeroSecreto();
intentos = 1;
}

function reiniciarJuego() {
//limpiar caja
limpiarCaja();
//indicar mensaje de intervalos de numeros
//Generar el numero aleatorio
//Inicializar el numero de intentos
condicionesIniciales();
// deshabilitar el boton del nuevo juego
document.querySelector('#reiniciar').setAttribute('disabled','true');
}
condicionesIniciales();

