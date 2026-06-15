let ataqueJugador;
let ataqueEnemigo;
let vidajugador = 3;
let vidaEnemigo = 3;

function iniciarJuego(){
    let seccionSeleccionarAtaque = document.getElementById("seleccionar-ataque").style.display = "none";
    let seccionReiniciar = document.getElementById("reiniciar").style.display = "none";
    
    let  botonMascotaJugador = document.getElementById('boton-mascota');
    botonMascotaJugador.addEventListener('click', seleccionarMascotaJugador);

    let botonFuego = document.getElementById('boton-fuego');
    botonFuego.addEventListener('click', ataqueFuego);

    let botonAgua = document.getElementById('boton-agua');
    botonAgua.addEventListener('click', ataqueAgua);

    let botonTierra = document.getElementById('boton-tierra');
    botonTierra.addEventListener('click', ataqueTierra);

    let botonReiniciar = document.getElementById('boton-reiniciar');
    botonReiniciar.addEventListener('click', reiniciarJuego);
    
}

function seleccionarMascotaJugador(){
    let seccionSeleccionarMascota = document.getElementById("seleccionar-mascota").style.display = "none";
    let seccionSeleccionarAtaque = document.getElementById("seleccionar-ataque").style.display = "flex";
    
    let inputHipoddoge = document.getElementById('hipodoge');
    let inputCapipepo = document.getElementById('capipepo');
    let inputRatigueya = document.getElementById('ratigueya');
    let spanMascotaJugador = document.getElementById('mascota-jugador');
   
    
    if(inputHipoddoge.checked){
        spanMascotaJugador.innerHTML = 'Hipodoge';
    } else if(inputCapipepo.checked){
        spanMascotaJugador.innerHTML = 'Capipepo';
    } else  if(inputRatigueya.checked){
        spanMascotaJugador.innerHTML = 'Ratigueya';
    } else{
        alert("Selecciona una macota");
    }
    seleccionarMascotaEnemigo();
    
}
function seleccionarMascotaEnemigo(){
    let mascotaAleatoria = aleatorio(1,3);
    let spanMascotaEnemigo = document.getElementById('mascota-enemigo');

    if (mascotaAleatoria == 1) {
        spanMascotaEnemigo.innerHTML = 'Hipodoge';
    } else if(mascotaAleatoria == 2){
        spanMascotaEnemigo.innerHTML = 'Capipepo';
    } else {
        spanMascotaEnemigo.innerHTML = 'Ratigueya';
    }
   
}

function ataqueFuego(){
    ataqueJugador = 'FUEGO';
    ataqueAleatorioEnemigo();
}

function ataqueAgua(){
    ataqueJugador = 'AGUA';
    ataqueAleatorioEnemigo();
}

function ataqueTierra(){
    ataqueJugador = 'TIERRA';
    ataqueAleatorioEnemigo();
}

function ataqueAleatorioEnemigo(){
    let ataqueAleatorio = aleatorio(1,3);

    if(ataqueAleatorio == 1){
        ataqueEnemigo = 'FUEGO';
    } else if(ataqueAleatorio == 2){
        ataqueEnemigo = 'AGUA';
    } else {
        ataqueEnemigo = 'TIERRA';
    }

    combate()
}

function combate(){
    let spanVidasJugador  = document.getElementById('vidas-jugador');
    let spanVidasEnemigo = document.getElementById('vidas-enemigo');
    
    if (ataqueEnemigo == ataqueJugador) {
        createMensaje("EMPATE");
    
      } else if (ataqueJugador == 'FUEGO' && ataqueEnemigo == 'TIERRA') {
        createMensaje("GANASTE 🎉");
        vidaEnemigo--
        spanVidasEnemigo.innerHTML = vidaEnemigo;
      } else if (ataqueJugador == 'AGUA' && ataqueEnemigo == 'FUEGO') {
        createMensaje("GANASTE 🎉");
        vidaEnemigo--
        spanVidasEnemigo.innerHTML = vidaEnemigo;
      } else if (ataqueJugador == 'TIERRA' && ataqueEnemigo == 'AGUA') {
        createMensaje("GANASTE 🎉");
        vidaEnemigo--
        spanVidasEnemigo.innerHTML = vidaEnemigo;
      } else {
        createMensaje("PERDISTE 😥"); 
        vidajugador--
        spanVidasJugador.innerHTML = vidajugador;
      }
    revisarVidas();

}

function revisarVidas(){
    

    if(vidaEnemigo == 0){
        createMensajeFinal("FELICITACIONES! Ganaste🤑");
        let seccionReiniciar = document.getElementById("reiniciar").style.display = "block";
    } else if(vidajugador == 0){
        createMensajeFinal("Lo siento, perdiste😓");
        let seccionReiniciar = document.getElementById("reiniciar").style.display = "block";
    }

}
function createMensaje(resultado) {
    let seccionMensajes = document.getElementById('resultado');
    let ataqueDelJugador = document.getElementById('ataque-del-jugador');
    let ataqueDelEnemigo = document.getElementById('ataque-del-enemigo');

    let nuevoAtaqueDelJugador = document.createElement('p');
    let nuevoAtaqueDelEnemigo = document.createElement('p');

    seccionMensajes.innerHTML = resultado;
    nuevoAtaqueDelJugador.innerHTML = ataqueJugador;
    nuevoAtaqueDelEnemigo.innerHTML = ataqueEnemigo;
 
    ataqueDelJugador.appendChild(nuevoAtaqueDelJugador);
    ataqueDelEnemigo.appendChild(nuevoAtaqueDelEnemigo);
}

function createMensajeFinal(resultadoFinal) {
    let seccionMensajes = document.getElementById('resultado');

    seccionMensajes.innerHTML = resultadoFinal;

    let botonFuego = document.getElementById('boton-fuego');
    botonFuego.disabled = true;

    let botonAgua = document.getElementById('boton-agua');
    botonAgua.disabled = true;

    let botonTierra = document.getElementById('boton-tierra');
    botonTierra.disabled = true;

}

function reiniciarJuego(){
    location.reload();
}

function aleatorio (min, max){
    return Math.floor(Math.random() * (max - min + 1) + min)
}

window.addEventListener('load', iniciarJuego)