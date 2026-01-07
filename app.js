const year = document.getElementById("year");
year.textContent = new Date().getFullYear();

const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

burger.addEventListener("click", () => {
  menu.classList.toggle("is-open");
});

menu.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => menu.classList.remove("is-open"));
});

/* ==========================
   BARBEROS + PORTAFOLIOS
========================== */

const barbers = [
  {
    name: "Barbero 1",
    role: "Fade / Taper",
    tag: "Top",
    photo: "assets/barbers/barbero1.png",
    portfolio: [
      { type: "image", src: "assets/barbers/barbero1-1.png" },
      { type: "image", src: "assets/barbers/barbero1-2.png" },
      { type: "image", src: "assets/barbers/barbero1-3.png" }
    ]
  },
  {
    name: "Barbero 2",
    role: "Barba / Perfilado",
    tag: "Pro",
    photo: "assets/barbers/barbero2.png",
    portfolio: [
      { type: "image", src: "assets/barbers/barbero2-1.png" },
      { type: "image", src: "assets/barbers/barbero2-2.png" },
      { type: "image", src: "assets/barbers/barbero2-3.png" }
    ]
  },
  {
    name: "Barbero 3",
    role: "Clásico / Ejecutivo",
    tag: "Nivel",
    photo: "assets/barbers/barbero3.png",
    portfolio: [
      { type: "image", src: "assets/barbers/barbero3-1.png" },
      { type: "image", src: "assets/barbers/barbero3-2.png" }
    ]
  },
  {
    name: "Barbero 4",
    role: "Diseños / Line-up",
    tag: "Fino",
    photo: "assets/barbers/barbero4.png",
    portfolio: [
      { type: "image", src: "assets/barbers/barbero4-1.png" },
      { type: "image", src: "assets/barbers/barbero4-2.png" }
    ]
  },
  {
    name: "Barbero 5",
    role: "Fade / Barba",
    tag: "Top",
    photo: "assets/barbers/barbero5.png",
    portfolio: [
      { type: "image", src: "assets/barbers/barbero5-1.png" },
      { type: "image", src: "assets/barbers/barbero5-2.png" }
    ]
  },
  {
    name: "Barbero 6",
    role: "Asesoría de estilo",
    tag: "Pro",
    photo: "assets/barbers/barbero6.png",
    portfolio: [
      { type: "image", src: "assets/barbers/barbero6-1.png" }
    ]
  },
  {
    name: "Barbero 7",
    role: "Cortes modernos",
    tag: "Nuevo",
    photo: "assets/barbers/barbero7.png",
    portfolio: [
      { type: "image", src: "assets/barbers/barbero7-1.png" }
    ]
  },
  {
    name: "Barbero 8",
    role: "Barba / Skin fade",
    tag: "Premium",
    photo: "assets/barbers/barbero8.png",
    portfolio: [
      { type: "image", src: "assets/barbers/barbero8-1.png" }
    ]
  }
];

/* ==========================
   CARDS BARBEROS
========================== */

const barbersGrid = document.getElementById("barbersGrid");

function barberCardTemplate(b, idx) {
  return `
    <article class="barber" data-index="${idx}">
      <div class="barber__top">
        <div class="barber__left">
          <img class="barber__photo" src="${b.photo}" alt="${b.name}">
          <div>
            <div class="barber__name">${b.name}</div>
            <div class="barber__role">${b.role}</div>
          </div>
        </div>
        <div class="barber__chip">${b.tag}</div>
      </div>
      <div class="barber__thumb">VER PORTAFOLIO</div>
      <div class="barber__bottom">Click para ver trabajos</div>
    </article>
  `;
}

barbersGrid.innerHTML = barbers.map(barberCardTemplate).join("");

/* ==========================
   MODAL PORTAFOLIO
========================== */

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalMedia = document.getElementById("modalMedia");
const modalClose = document.getElementById("modalClose");
const modalBackdrop = document.getElementById("modalBackdrop");
const prevMedia = document.getElementById("prevMedia");
const nextMedia = document.getElementById("nextMedia");

let currentBarberIndex = 0;
let currentMediaIndex = 0;

function renderMedia() {
  const barber = barbers[currentBarberIndex];
  const item = barber.portfolio[currentMediaIndex];

  modalTitle.textContent = `${barber.name} • Portafolio (${currentMediaIndex + 1}/${barber.portfolio.length})`;

  modalMedia.innerHTML = `
    <img src="${item.src}" alt="Trabajo de ${barber.name}">
  `;
}

function openModal(index) {
  currentBarberIndex = index;
  currentMediaIndex = 0;
  modal.classList.add("is-open");
  document.body.style.overflow = "hidden";
  renderMedia();
}

function closeModal() {
  modal.classList.remove("is-open");
  document.body.style.overflow = "";
  modalMedia.innerHTML = "";
}

barbersGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".barber");
  if (!card) return;
  openModal(Number(card.dataset.index));
});

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);

document.addEventListener("keydown", (e) => {
  if (!modal.classList.contains("is-open")) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowRight") nextMedia.click();
  if (e.key === "ArrowLeft") prevMedia.click();
});

prevMedia.addEventListener("click", () => {
  const barber = barbers[currentBarberIndex];
  currentMediaIndex =
    (currentMediaIndex - 1 + barber.portfolio.length) %
    barber.portfolio.length;
  renderMedia();
});

nextMedia.addEventListener("click", () => {
  const barber = barbers[currentBarberIndex];
  currentMediaIndex =
    (currentMediaIndex + 1) %
    barber.portfolio.length;
  renderMedia();
});
