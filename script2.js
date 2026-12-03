//NAVEGACION: 3 estados principales

//Buscar todos los frames 
const pantallaInicial = document.querySelector('#vista-inicial');
const pantallaLento = document.querySelector('#vista-lento');
const pantallaTunel = document.querySelector('#vista-tunel');
const pantallaRapido1 = document.querySelector('#vista-rapido-1');
const pantallaRapido2 = document.querySelector('#vista-rapido-2');
const pantallaRapido3 = document.querySelector('#vista-rapido-3');

//Apagar todas (estado-oculto) para prender solo una
function ocultarPantallas() {
    pantallaInicial.style.opacity = '';
    pantallaInicial.classList.remove('estado-activado');
    pantallaInicial.classList.add('estado-oculto');

    pantallaLento.style.opacity = '';
    pantallaLento.classList.remove('estado-activado');
    pantallaLento.classList.add('estado-oculto');

    pantallaTunel.style.opacity = '';
    pantallaTunel.classList.remove('estado-activado');
    pantallaTunel.classList.add('estado-oculto');

    pantallaRapido1.style.opacity = '';
    pantallaRapido1.classList.remove('estado-activado');
    pantallaRapido1.classList.add('estado-oculto');

    pantallaRapido2.style.opacity = '';
    pantallaRapido2.classList.remove('estado-activado');
    pantallaRapido2.classList.add('estado-oculto');

    pantallaRapido3.style.opacity = '';
    pantallaRapido3.classList.remove('estado-activado');
    pantallaRapido3.classList.add('estado-oculto');
}

//Activar solo uno
function mostrarInicio() {
    ocultarPantallas ();
    pantallaInicial.classList.remove('estado-oculto');
    pantallaInicial.classList.add('estado-activado');
}

function mostrarLento() {
    ocultarPantallas ();
    pantallaLento.classList.remove('estado-oculto');
    pantallaLento.classList.add('estado-activado');
    sliderTiempo.forEach(function (s) {s.value = 0;});
}

function mostrarTunel() {
    ocultarPantallas ();
    pantallaTunel.classList.remove('estado-oculto');
    pantallaTunel.classList.add('estado-activado');
    sliderTiempo.forEach(function (s) {s.value = 50;});
}

function mostrarRapido1() {
    ocultarPantallas ();
    pantallaRapido1.classList.remove('estado-oculto');
    pantallaRapido1.classList.add('estado-activado');
    sliderTiempo.forEach(function(s) {s.value = 100;});
}

function mostrarRapido2() {
    ocultarPantallas ();
    pantallaRapido2.classList.remove('estado-oculto');
    pantallaRapido2.classList.add('estado-activado');

    setTimeout(mostrarRapido3, 5000)
}

function mostrarRapido3() {
    ocultarPantallas ();
    pantallaRapido3.classList.remove('estado-oculto');
    pantallaRapido3.classList.add('estado-activado');
}

//Buscar botones del nav bar

const botonLento = document.querySelectorAll('.boton-lento');
const botonTunel = document.querySelectorAll('.boton-tunel');
const botonRapido1 = document.querySelectorAll('.boton-rapido');

//botones dentro de estado rapido
const botonActivacion = document.querySelector('.boton-activacion');

//Poner la accion en los botones

botonLento.forEach(function (boton) {
    boton.addEventListener('click', mostrarLento)
});

botonTunel.forEach(function (boton) {
    boton.addEventListener('click', mostrarTunel)
});

botonRapido1.forEach(function (boton) {
    boton.addEventListener('click', mostrarRapido1)
});

botonActivacion.addEventListener('click', mostrarRapido2);

//BOTON HOMEPAGE

const botonesHome = document.querySelectorAll('.boton-home')

function abrirHome() {
    ocultarPantallas ();
    pantallaInicial.classList.remove('estado-oculto')
    pantallaInicial.classList.add('estado-activado');
}

botonesHome.forEach(function (boton) {
    boton.addEventListener('click', abrirHome);
});

//boton return a rapido 1
const botonVolverRapido = document.querySelector('.boton-volver-rapido')

botonVolverRapido.addEventListener('click', mostrarRapido1)



//FRAME DE INICIO
//overlay de instrucciones

const botonesAyuda = document.querySelectorAll('.boton-circulo-ayuda');
const overlaysIntrucciones = document.querySelectorAll('.overlay-instrucciones');
const botonesCerrarInstrucciones = document.querySelectorAll('.cerrar-instrucciones');

function abrirInstrucciones () {
    overlaysIntrucciones.forEach(function (overlay) {
        overlay.classList.add('abierto');
    });
}

function cerrarInstrucciones () {
    overlaysIntrucciones.forEach(function (overlay) {
        overlay.classList.remove('abierto');
    });
}

botonesAyuda.forEach(function (boton) {
    boton.addEventListener('click', abrirInstrucciones);
});

botonesCerrarInstrucciones.forEach(function (botonX) {
    botonX.addEventListener('click', cerrarInstrucciones);
});


//FRAME TIEMPO LENTO
//abrir y cerrar overlays 

//buscar 5 circulso titilando
const puntoLento1 = document.querySelector('.b1 .punto-click');
const puntoLento2 = document.querySelector('.b2 .punto-click');
const puntoLento3 = document.querySelector('.b3 .punto-click');
const puntoLento4 = document.querySelector('.b4 .punto-click');
const puntoLento5 = document.querySelector('.b5 .punto-click');

//buscar los 5 overlays 
const overlayLento1 = document.querySelector('#overlay-lento-1');
const overlayLento2 = document.querySelector('#overlay-lento-2');
const overlayLento3 = document.querySelector('#overlay-lento-3');
const overlayLento4 = document.querySelector('#overlay-lento-4');
const overlayLento5 = document.querySelector('#overlay-lento-5');

//funcion para abrir cada overlay

function abrirOverlayLento1() {
    overlayLento1.classList.add('abierto');
    construirFiguras('#overlay-lento-1');
}

function abrirOverlayLento2() {
    overlayLento2.classList.add('abierto');
    construirFiguras('#overlay-lento-2');
}

function abrirOverlayLento3() {
    overlayLento3.classList.add('abierto');
    construirFiguras('#overlay-lento-3');
}

function abrirOverlayLento4() {
    overlayLento4.classList.add('abierto');
    construirFiguras('#overlay-lento-4');
}

function abrirOverlayLento5() {
    overlayLento5.classList.add('abierto');
    construirFiguras('#overlay-lento-5');
}

// conecxion click con overlay

puntoLento1.addEventListener('click', abrirOverlayLento1);
puntoLento2.addEventListener('click', abrirOverlayLento2);
puntoLento3.addEventListener('click', abrirOverlayLento3);
puntoLento4.addEventListener('click', abrirOverlayLento4);
puntoLento5.addEventListener('click', abrirOverlayLento5);

//cerrar overlays con x

const botonesCerrarLento = document.querySelectorAll('#vista-lento .overlay-cerrar');

function cerrarOverlayLento() {
    clearInterval(relojLento);
    overlayLento1.classList.remove('abierto');
    overlayLento2.classList.remove('abierto');
    overlayLento3.classList.remove('abierto');
    overlayLento4.classList.remove('abierto');
    overlayLento5.classList.remove('abierto');
}

botonesCerrarLento.forEach(function(botonX){
    botonX.addEventListener('click', cerrarOverlayLento);
})

//FIGURAS - POR SEGUNDO

let relojLento;

function construirFiguras (selectorOverlay) {
    const overlay = document.querySelector(selectorOverlay)
    const capas = overlay.querySelectorAll('.capa')

    capas.forEach(function (capa) {
        capa.classList.remove('visible');
    });

    let numeroDeCapa = 0;

    clearInterval(relojLento)

    relojLento = setInterval(function() {
        if (capas[numeroDeCapa]) {
            capas[numeroDeCapa].classList.add('visible');
            numeroDeCapa = numeroDeCapa + 1;
        } else {
            clearInterval(relojLento);
        }
    }, 1000);
}

//OVERLAYS: Tiempo Rapido

//buscar las 5 tarjetas para abrir los overlays
const tarjetaRapido1 = document.querySelector('.tarjeta-1');
const tarjetaRapido2 = document.querySelector('.tarjeta-2');
const tarjetaRapido3 = document.querySelector('.tarjeta-3');
const tarjetaRapido4 = document.querySelector('.tarjeta-4');
const tarjetaRapido5 = document.querySelector('.tarjeta-5');

//buscar los 5 overlays
const overlayRapido1 = document.querySelector('#overlay-rapido-1');
const overlayRapido2 = document.querySelector('#overlay-rapido-2');
const overlayRapido3 = document.querySelector('#overlay-rapido-3');
const overlayRapido4 = document.querySelector('#overlay-rapido-4');
const overlayRapido5 = document.querySelector('#overlay-rapido-5');

//abrir overlays
function abrirOverlayRapido1() {
    overlayRapido1.classList.add('abierto');
    iniciarTemporizadorRapido('#overlay-rapido-1');
}

function abrirOverlayRapido2() {
    overlayRapido2.classList.add('abierto');
    iniciarTemporizadorRapido('#overlay-rapido-2');
}

function abrirOverlayRapido3() {
    overlayRapido3.classList.add('abierto');
    iniciarTemporizadorRapido('#overlay-rapido-3');
}

function abrirOverlayRapido4() {
    overlayRapido4.classList.add('abierto');
    iniciarTemporizadorRapido('#overlay-rapido-4');
}

function abrirOverlayRapido5() {
    overlayRapido5.classList.add('abierto');
    iniciarTemporizadorRapido('#overlay-rapido-5');
}

//accion de abrir
tarjetaRapido1.addEventListener('click',abrirOverlayRapido1);
tarjetaRapido2.addEventListener('click',abrirOverlayRapido2);
tarjetaRapido3.addEventListener('click',abrirOverlayRapido3);
tarjetaRapido4.addEventListener('click',abrirOverlayRapido4);
tarjetaRapido5.addEventListener('click',abrirOverlayRapido5);

//cerrar overlay

const botonesCerrarRapido = document.querySelectorAll('#vista-rapido-3 .overlay-cerrar');

function cerrarOverlaysRapido () {
    clearInterval(relojRapido);
    overlayRapido1.classList.remove('abierto');
    overlayRapido2.classList.remove('abierto');
    overlayRapido3.classList.remove('abierto');
    overlayRapido4.classList.remove('abierto');
    overlayRapido5.classList.remove('abierto');
}

botonesCerrarRapido.forEach(function (botonX) {
    botonX.addEventListener('click', cerrarOverlaysRapido);
});

//TEMPORIZADOR BARRAS

let relojRapido;
let overlayRapidoActual;

function iniciarTemporizadorRapido (selectorOverlay) {

    overlayRapidoActual = selectorOverlay;
    const overlay = document.querySelector(selectorOverlay);
    const barras = overlay.querySelectorAll('.barra-tiempo');

    barras.forEach(function(barra) {
        barra.classList.add('activa');
    });

    let indiceBarra = barras.length - 1
    clearInterval(relojRapido)

    relojRapido = setInterval(function () {
        if(barras[indiceBarra]){
            barras[indiceBarra].classList.remove('activa');
            indiceBarra = indiceBarra - 1;
        } else {
            clearInterval(relojRapido);
            cerrarOverlaysRapido();
        }
    }, 1000)
}

//boton para refresh el tiempo de las barritas

const botonRefreshRapido = document.querySelectorAll('.boton-reload-rapido');

function reiniciarTemporizador () {
    iniciarTemporizadorRapido(overlayRapidoActual);
}

botonRefreshRapido.forEach(function (botonRefresh) {
    botonRefresh.addEventListener('click', reiniciarTemporizador);
});




//========BOTON INFO=======

const botonAbrirInfo = document.querySelector('#boton-info');
const botonCerrarInfo = document.querySelector('#boton-cerrar-bibliografia')
const overlayBibliografia = document.querySelector('#overlay-bibliografia')

function abrirBibliografia () {
    overlayBibliografia.classList.add('abierto');
}

function cerrarBibliografia () {
    overlayBibliografia.classList.remove('abierto');
}

botonAbrirInfo.addEventListener('click', abrirBibliografia);
botonCerrarInfo.addEventListener('click', cerrarBibliografia);


//Slider - transiciones fluidaz 
const sliderTiempo = document.querySelectorAll('.slider-tiempo')

function moverSlider(evento) {
    const valor = Number(evento.target.value);

    sliderTiempo.forEach(function(slider){
        slider.value = valor;
    });

    //parte 1
    if(valor<=50) {
        const mezcla = valor/50

        pantallaLento.classList.remove('estado-oculto');
        pantallaLento.classList.add('estado-activado');

        pantallaTunel.classList.remove('estado-oculto');
        pantallaTunel.classList.add('estado-activado');

        pantallaRapido1.classList.remove('estado-activado');
        pantallaRapido1.classList.add('estado-oculto');

        //opacidades
        pantallaLento.style.opacity = 1 - mezcla;
        pantallaTunel.style.opacity = mezcla;
        pantallaRapido1.style.opacity = 0;

        //parte 2
    } else {
        const mezcla = (valor-50)/50

        pantallaLento.classList.remove('estado-activado');
        pantallaLento.classList.add('estado-oculto');

        pantallaTunel.classList.remove('estado-oculto');
        pantallaTunel.classList.add('estado-activado');

        pantallaRapido1.classList.remove('estado-oculto');
        pantallaRapido1.classList.add('estado-activado');

        //opacidad
        pantallaLento.style.opacity = 0;
        pantallaTunel.style.opacity = 1 - mezcla;
        pantallaRapido1.style.opacity = mezcla;
    }
}

sliderTiempo.forEach(function (slider) {
    slider.addEventListener('input', moverSlider);
});