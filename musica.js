// Reproductor (MP3 y YouTube) con letra sincronizada
const audio = document.getElementById('audio');
const play = document.getElementById('play');
const titulo = document.getElementById('titulo');
const linea = document.getElementById('linea');
const video = document.getElementById('video');
let actual = 0, texto = '', yt = null, ytListo = false;

const cancion = () => CANCIONES[actual];
// saca el código de 11 letras de un enlace de YouTube
const idYoutube = enlace => (enlace.match(/(?:v=|youtu\.be\/|shorts\/|embed\/|^)([\w-]{11})(?![\w-])/) || [])[1];

function mostrar(nuevo) {
  if (nuevo === texto) return;
  texto = nuevo;
  linea.classList.add('oculta');
  setTimeout(() => { pintar(texto); linea.classList.remove('oculta'); }, 400);
}

// ---- español arriba, línea delgada, inglés abajo ----
const ES = new Set('que de el la los las y yo tú tu mi porque pero para por con una un estoy eres es soy quiero cuando como lo te se más si sí nunca solo todo esta este del al le ya quién'.split(' '));
const EN = new Set("the you and i i'm i'd i'll don't can't won't of to my your it it's is we that this what when with for be on just know love she they so but all now how cause if are was will never".split(' '));

// cuenta cuántas palabras de cada idioma hay
function idioma(frase) {
  let es = 0, en = 0;
  for (const p of frase.toLowerCase().replace(/’/g, "'").split(/\s+/)) {
    const w = p.replace(/^[^a-záéíóúñü]+|[^a-záéíóúñü]+$/g, '');
    if (EN.has(w)) en++;
    else if (ES.has(w) || /[áéíóúñ¿¡]/.test(p)) es++;
  }
  return { es, en };
}

// devuelve [español, inglés], o solo [frase] si está en un idioma
function separar(frase) {
  if (frase.includes('|')) return frase.split('|').map(x => x.trim());
  const f = frase.replace(/([a-záéíóúñ])([A-Z])/g, '$1 $2');   // "películaWhen"
  let mejor = null, puntos = 0;
  for (const m of f.matchAll(/\s+/g)) {
    const a = f.slice(0, m.index), b = f.slice(m.index + m[0].length);
    const A = idioma(a), B = idioma(b);
    const mayuscula = /^["'(¿]?[A-Z]/.test(b) ? .5 : 0;
    if (A.es && B.en && !A.en && !B.es && A.es + B.en + mayuscula > puntos) {
      mejor = [a, b]; puntos = A.es + B.en + mayuscula;
    } else if (A.en && B.es && !A.es && !B.en && A.en + B.es + mayuscula > puntos) {
      mejor = [b, a]; puntos = A.en + B.es + mayuscula;   // venía al revés
    }
  }
  return mejor || [frase];
}

function pintar(frase) {
  const [arriba, abajo] = separar(frase);
  if (!abajo) { linea.textContent = arriba; return; }
  const raya = document.createElement('span');
  raya.style.cssText = 'display:block;width:90px;height:1px;margin:8px auto;background:rgba(255,190,225,.7)';
  linea.replaceChildren(arriba, raya, abajo);
}

function icono(sonando) {
  play.classList.toggle('sonando', sonando);
  play.setAttribute('aria-label', sonando ? 'Pausar' : 'Reproducir');
}

function cargar(i, reproducir) {
  actual = (i + CANCIONES.length) % CANCIONES.length;
  audio.pause();
  if (ytListo) yt.stopVideo();
  icono(false);
  mostrar('');
  titulo.textContent = cancion().titulo;
  video.classList.toggle('visible', !!cancion().youtube);

  if (!cancion().youtube) {
    audio.src = cancion().archivo;
    if (reproducir) sonar();
    return;
  }
  const id = idYoutube(cancion().youtube);
  if (!id) return mostrar('Pega el enlace de YouTube en cancion.js');
  if (!ytListo) return mostrar('YouTube está cargando, toca reproducir en un momento');
  reproducir ? yt.loadVideoById(id) : yt.cueVideoById(id);
}

function sonar() {
  if (!cancion().youtube) {
    audio.play().catch(() => mostrar('Agrega tu audio: ' + cancion().archivo));
  } else if (ytListo && idYoutube(cancion().youtube)) {
    yt.playVideo();
  }
}

play.onclick = () => {
  const sonando = cancion().youtube ? ytListo && yt.getPlayerState() === 1 : !audio.paused;
  if (!sonando) return sonar();
  cancion().youtube ? yt.pauseVideo() : audio.pause();
};
document.getElementById('prev').onclick = () => cargar(actual - 1, true);
document.getElementById('next').onclick = () => cargar(actual + 1, true);

audio.onplay = () => icono(true);
audio.onpause = () => icono(false);
audio.onended = () => cargar(actual + 1, true);

// la letra sigue el tiempo de la canción
setInterval(() => {
  let segundo = 0;
  if (cancion().youtube) {
    if (!ytListo || ![1, 2].includes(yt.getPlayerState())) return;
    segundo = yt.getCurrentTime();
  } else {
    if (!audio.currentTime) return;
    segundo = audio.currentTime;
  }
  const paso = cancion().letra.filter(([s]) => s <= segundo).pop();
  mostrar(paso ? paso[1] : '');
}, 250);

// YouTube: solo se carga si hay alguna canción de YouTube
if (CANCIONES.some(c => c.youtube)) {
  window.onYouTubeIframeAPIReady = () => {
    yt = new YT.Player('yt', {
      width: 200, height: 200,
      playerVars: { playsinline: 1 },
      events: {
        onReady: () => { ytListo = true; if (cancion().youtube) cargar(actual); },
        onStateChange: e => {
          if (!cancion().youtube) return;
          icono(e.data === 1);
          if (e.data === 0) cargar(actual + 1, true);
        }
      }
    });
  };
  const script = document.createElement('script');
  script.src = 'https://www.youtube.com/iframe_api';
  document.body.appendChild(script);
}

cargar(0);