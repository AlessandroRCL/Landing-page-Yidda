/* Utilidad: seleccionar elementos */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

/* Estado del producto por emoción */
const EMOTIONS = {
  alegria: {
    name: "Alegría",
    desc: "Notas cítricas y vainilla suave. Dulce equilibrio que ilumina tu día.",
    aura: "var(--pastel-alegria)",
    badge: "Bonbon brillante",
    img: "assets/img/bonbon-alegria.png",
    price: 9.9
  },
  tristeza: {
    name: "Tristeza",
    desc: "Arándanos suaves y toque de lavanda. Un abrazo calmante.",
    aura: "var(--pastel-tristeza)",
    badge: "Bonbon calmado",
    img: "assets/img/bonbon-tristeza.png",
    price: 9.9
  },
  furia: {
    name: "Furia",
    desc: "Frutos rojos intensos con centro de cacao profundo.",
    aura: "var(--pastel-furia)",
    badge: "Bonbon vibrante",
    img: "assets/img/bonbon-furia.png",
    price: 9.9
  },
  miedo: {
    name: "Miedo",
    desc: "Uvas blancas y vainilla ahumada. Misterio y suavidad.",
    aura: "var(--pastel-miedo)",
    badge: "Bonbon tenue",
    img: "assets/img/bonbon-miedo.png",
    price: 9.9
  },
  asco: {
    name: "Asco",
    desc: "Pistacho delicado con lima dulce. Sorprendentemente fresco.",
    aura: "var(--pastel-asco)",
    badge: "Bonbon fresco",
    img: "assets/img/bonbon-asco.png",
    price: 9.9
  }
};

/* Referencias UI */
const bonbonImg  = $("#bonbonImg");
const bonbonAura = $("#bonbonAura");
const bonbonName = $("#bonbonName");
const bonbonDesc = $("#bonbonDesc");
const bonbonBadge= $("#bonbonBadge");
const priceValue = $("#priceValue");
const chips      = $$(".chip");
const qtyInput   = $("#qtyInput");
const qtyBtns    = $$(".qty-btn");
const demoBtn    = $("#demoBtn");

/* Año dinámico en footer */
$("#year").textContent = new Date().getFullYear();

/* --- Menú responsive (actualizado para centrar) --- */
const navToggle = document.querySelector(".nav-toggle");
const menu = document.querySelector("#menu");
navToggle?.addEventListener("click", () => {
  const open = menu.classList.contains("is-open");
  if (open) {
    menu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  } else {
    menu.classList.add("is-open");
    navToggle.setAttribute("aria-expanded", "true");
  }
});


/* Cambio de emoción */
let currentKey = "alegria";
function setEmotion(key){
  const e = EMOTIONS[key];
  if(!e) return;
  currentKey = key;

  // Actualizar UI
  bonbonImg.src = e.img;
  bonbonImg.alt = `Bombón - ${e.name}`;
  bonbonAura.style.background = `var(--pastel-${key})`;
  bonbonName.textContent = e.name;
  bonbonDesc.textContent = e.desc;
  bonbonBadge.textContent = e.badge;
  priceValue.textContent = `S/ ${e.price.toFixed(2)}`;

  // Selección visual chips
  chips.forEach(c => c.setAttribute("aria-pressed", String(c.dataset.emotion === key)));
}

chips.forEach(c => c.addEventListener("click", () => setEmotion(c.dataset.emotion)));

/* Control de cantidad simple */
qtyBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const action = btn.dataset.action;
    const val = parseInt(qtyInput.value || "1", 10);
    const next = Math.max(1, action === "inc" ? val + 1 : val - 1);
    qtyInput.value = String(next);
  });
});

/* Carrusel automático con pausa hover */
let autoTimer = null;
let paused = false;
const order = Object.keys(EMOTIONS);
function startAuto(){
  stopAuto();
  autoTimer = setInterval(() => {
    if(paused) return;
    const idx = order.indexOf(currentKey);
    const next = order[(idx + 1) % order.length];
    setEmotion(next);
  }, 3500);
}
function stopAuto(){
  if(autoTimer) clearInterval(autoTimer);
  autoTimer = null;
}
$(".product-view").addEventListener("mouseenter", () => paused = true);
$(".product-view").addEventListener("mouseleave", () => paused = false);
demoBtn.addEventListener("click", () => {
  if(autoTimer){ stopAuto(); demoBtn.textContent = "Demo de cambio automático"; }
  else { startAuto(); demoBtn.textContent = "Detener demo"; }
});

/* Iniciar con Alegría */
setEmotion("alegria");

