/* ========================================= */
/* 1. LOGIN Y SOBRE (MANTENIDO) */
/* ========================================= */
function validarLogin(){
    let user=document.getElementById("usuario")?.value.toLowerCase();
    let pass=document.getElementById("password")?.value;
    if(user==="clarissa" && pass==="27-06-2025"){
        location.href="inicio.html";
    } else {
        alert("Datos incorrectos 💔");
    }
}

document.addEventListener("keydown",e=>{
    if(e.key==="Enter") validarLogin();
});

function abrirSobre(){
    document.getElementById("carta-login").classList.remove("oculto");
}

function cerrarSobre(){
    document.getElementById("carta-login").classList.add("oculto");
}

/* ========================================= */
/* 2. CARTA (MANTENIDO) */
/* ========================================= */
const texto = `<div style="text-align:center;">

Durante el día y antes de irme a dormir,
ando <b><a href="https://www.youtube.com/watch?v=dwucZ5Kpuww&list=RD8cKvvmPwgP4&index=2" target="_blank">Pensando en Ti</a></b>,
porque te llevo en mi corazón y en mi mente constantemente.

Extraño ver tus <b><a href="https://www.youtube.com/watch?v=7GDp7S1HgSk&list=RDMM&index=7" target="_blank">Ojitos Lindos</a></b> brillando <b><a href="https://www.youtube.com/watch?v=teQKBcRImWc" target="_blank">Como Estrellas</a></b>, perdiéndome en esa luz,
y tu carita tan bonita, tan perfecta para mí, porque ante mis ojos siempre serás mi <b><a href="https://www.youtube.com/watch?v=oKma5VMavZk" target="_blank">Cover Girl</a></b>.

Me enamoré de ti completamente,
porque <b><a href="https://www.youtube.com/watch?v=F1_aOX0acbY&list=RDMM&start_radio=1&rv=34zxhkrkCOk" target="_blank">La Plena</a></b>, no sé qué hiciste conmigo,
pero te quedaste aquí, y te agradezco por eso.

Aunque por un tiempo lo nuestro fue un <b><a href="https://www.youtube.com/watch?v=EDbvvnxVCr0" target="_blank">Secreto de Amor</a></b>,
para mí ya no era secreto, quería que el mundo supiera lo que siento,
lo completamente enamorado que estoy de ti.

Quizás para otros esto sea una <b><a href="https://www.youtube.com/watch?v=wmef2TEPGgo&list=RD8cKvvmPwgP4&index=6" target="_blank">Stupid Love Story</a></b>,
algo pasajero, algo sin memoria,pero tú y yo sabemos la verdad,
lo que vivimos, lo que fue realidad.

Lo nuestro no se pierde como <b><a href="https://www.youtube.com/watch?v=HPUJ4wCCSB0" target="_blank">Arena Entre Mis Dedos</a></b>,
no es algo frágil, ni un simple recuerdo; aunque para algunos suene algo <b><a href="https://www.youtube.com/watch?v=dGzpsBSJZow&list=RD8cKvvmPwgP4&index=3" target="_blank">Maquiavélico</a></b>,
lo nuestro fue real y auténtico.

Por eso quiero decirte cuánto <b><a href="https://www.youtube.com/watch?v=bMvTKVtKwOI" target="_blank">Te Quiero</a></b>,
que yo siempre voy a <b><a href="https://www.youtube.com/watch?v=QOphvzgKqp0" target="_blank">Count on You</a></b>, como tú conmigo,
y más allá del tiempo, más allá del miedo, porque eres alguien especial en mi vida,
y sinceramente <b><a href="https://www.youtube.com/watch?v=aDCcLQto5BM&list=RDMM&index=6" target="_blank">Me Rehúso</a></b> a perderte, sin medida.

Aunque no siempre pueda darte <b><a href="https://www.youtube.com/watch?v=6nghc9zSMu4" target="_blank">Una Rosa</a></b>,
te doy pequeños detalles, como por ejemplo una carta;
es un símbolo de algo sentimental hacia ti, demostrando lo mucho que me importas.

Quizás no lo sepas, pero siempre al verte frente a mí,
aunque <b><a href="https://www.youtube.com/watch?v=34zxhkrkCOk" target="_blank">No Digas Nada</a></b>, ya es suficiente
para alegrarme el día, solo viendo tu linda carita.

En tu vida <b><a href="https://www.youtube.com/watch?v=lbJfKecbRCc" target="_blank">Amárrame</a></b>, no me dejes ir,
que yo tampoco te quiero perder, y si hace falta esperar por ti,
yo lo haría, una y otra vez, y siempre te esperaré <b><a href="https://www.youtube.com/watch?v=J8Uvreoy1sQ" target="_blank">En el Muelle de San Blas</a></b>.

Porque lo nuestro fue tan natural, tan sincero y verdadero,
y sin darnos cuenta, en cada intento,
aprendimos el <b><a href="https://www.youtube.com/watch?v=8cKvvmPwgP4&list=RD8cKvvmPwgP4&start_radio=1&rv=7GDp7S1HgSk" target="_blank">Querer Querernos</a></b>.

Porque al final...
<b><a href="https://www.tiktok.com/@can.xander?lang=es" target="_blank">No solo es una Acción,</a></b> <b><a href="https://www.instagram.com/can.xander/?hl=es" target="_blank"> sino un Sentimiento</a></b>.

</div>`
;

function escribirCarta(){
    let el=document.getElementById("texto-carta");
    if(!el) return;
    let i=0;
    function escribir(){
        if(i<texto.length){
            el.innerHTML=texto.substring(0,i);
            i++;
            setTimeout(escribir,10);
        }
    }
    escribir();
}

/* ========================================= */
/* 3. GALERÍA: ZOOM Y CIERRE (CORREGIDO) */
/* ========================================= */
function abrirImagen(img) {
    const modal = document.getElementById("modal");
    const imgGrande = document.getElementById("imgGrande");
    if (modal && imgGrande) {
        imgGrande.src = img.src;
        modal.style.display = "flex"; // Forzamos apertura
    }
}

function cerrarImagen() {
    const modal = document.getElementById("modal");
    if (modal) {
        modal.style.display = "none"; // Forzamos cierre
    }
}

// Cierre al hacer clic en el fondo oscuro
window.onclick = function(event) {
    const modal = document.getElementById("modal");
    if (event.target == modal) {
        cerrarImagen();
    }
}

/* ========================================= */
/* 4. LIBRO INTERACTIVO (MANTENIDO) */
/* ========================================= */
let inst_pageFlip; 

function inicializarLibro() {
    const contenedor = document.getElementById("libro-interactivo");
    if (!contenedor) return;

    contenedor.innerHTML = ""; 

    for (let i = 1; i <= 79; i++) {
        const pagina = document.createElement("div");
        pagina.className = "page";
        // Importante: La primera y última página como hard para que sea portada real
        if (i === 1 || i === 79) pagina.setAttribute("data-density", "hard");
        
        pagina.innerHTML = `<img src="pdf/${i}.jpg" alt="Página ${i}" class="img-libro">`;
        contenedor.appendChild(pagina);
    }

    inst_pageFlip = new St.PageFlip(contenedor, {
        width: 500,           // Ancho de UNA página
        height: 700,          // Alto de la página
        size: "fixed",        // Cambiamos a 'fixed' para mantener el tamaño real que quieres
        minWidth: 500,
        minHeight: 700,
        maxWidth: 1000,
        maxHeight: 700,
        showCover: true,      // ESTO QUITA LA HOJA BLANCA AL INICIO
        usePortrait: false,   // Permite ver dos páginas cuando está abierto
        flippingTime: 1000,
        drawShadow: true,
        startPage: 0
    });

    inst_pageFlip.loadFromHTML(document.querySelectorAll(".page"));

    inst_pageFlip.on('flip', (e) => {
        const btn = document.getElementById("btn-volver-portada");
        if (btn) {
            if (e.data >= 78) {
                btn.style.display = "block";
            } else {
                btn.style.display = "none";
            }
        }
    });
}

/* ========================================= */
/* 5. EL MOTOR DE CARGA (UNIFICADO) */
/* ========================================= */
window.onload = () => {
    // Carta
    if (document.getElementById("texto-carta")) escribirCarta();

    // Video
    const video = document.getElementById("video");
    if (video) video.play().catch(() => {});

    // Libro
    if (document.getElementById("libro-interactivo")) inicializarLibro();

    // 🔥 CAÍDA DE FOTOS (Activación)
    const fotos = document.querySelectorAll(".polaroid");
    fotos.forEach((foto, i) => {
        foto.style.animationDelay = (i * 0.15) + "s";
        foto.classList.add("caer-animacion");
    });

    // GIF y Corazones (ya corren por fuera)
};

/* ========================================= */
/* 6. EFECTOS EXTRAS (CORAZONES Y GIF) */
/* ========================================= */
setInterval(()=>{
    let container = document.getElementById("corazones");
    if(!container) return;
    let e=document.createElement("span");
    e.innerHTML=["❤️","🦋"][Math.floor(Math.random()*2)];
    e.style.left=Math.random()*100+"vw";
    e.style.fontSize=Math.random()*20+15+"px";
    container.appendChild(e);
    setTimeout(()=>e.remove(),6000);
},300);

function reiniciarGif(){
    let gif = document.getElementById("gif");
    if(gif){
        let src = gif.src;
        gif.src = ""; gif.src = src;
    }
}
setInterval(reiniciarGif, 2000);