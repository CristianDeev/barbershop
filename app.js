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

const barbers = [
  {
    name: "Barbero 1",
    role: "Fade / Taper",
    tag: "Top",
    portfolio: [
      { type: "image", src: "https://images.unsplash.com/photo-1520975682031-a5b9f54a9a3b?auto=format&fit=crop&w=1600&q=80" },
      { type: "image", src: "https://images.unsplash.com/photo-1520975867597-0b2732a1851a?auto=format&fit=crop&w=1600&q=80" },
      { type: "video", src: "https://www.w3schools.com/html/mov_bbb.mp4" }
    ]
  },
  {
    name: "Barbero 2",
    role: "Barba / Perfilado",
    tag: "Pro",
    portfolio: [
      { type: "image", src: "https://images.unsplash.com/photo-1517832606294-2f94b1a6e7aa?auto=format&fit=crop&w=1600&q=80" },
      { type: "image", src: "https://images.unsplash.com/photo-1520975693411-4b2c919a6f5f?auto=format&fit=crop&w=1600&q=80" }
    ]
  },
  {
    name: "Barbero 3",
    role: "Clásico / Ejecutivo",
    tag: "Nivel",
    portfolio: [
      { type: "image", src: "https://images.unsplash.com/photo-1520975958225-9b132b9dbf4c?auto=format&fit=crop&w=1600&q=80" }
    ]
  },
  {
    name: "Barbero 4",
    role: "Diseños / Line-up",
    tag: "Fino",
    portfolio: [
      { type: "image", src: "https://images.unsplash.com/photo-1520975912848-7a1e4b6b49e7?auto=format&fit=crop&w=1600&q=80" }
    ]
  },
  {
    name: "Barbero 5",
    role: "Fade / Barba",
    tag: "Top",
    portfolio: [
      { type: "image", src: "https://images.unsplash.com/photo-1520975947028-2b0bdc87c3e0?auto=format&fit=crop&w=1600&q=80" }
    ]
  },
  {
    name: "Barbero 6",
    role: "Asesoría de estilo",
    tag: "Pro",
    portfolio: [
      { type: "image", src: "https://images.unsplash.com/photo-1520975952908-9ce1f97d0b80?auto=format&fit=crop&w=1600&q=80" }
    ]
  },
  {
    name: "Barbero 7",
    role: "Cortes modernos",
    tag: "Nuevo",
    portfolio: [
      { type: "image", src: "https://images.unsplash.com/photo-1520975699938-7b99b3c1b2e7?auto=format&fit=crop&w=1600&q=80" }
    ]
  },
  {
    name: "Barbero 8",
    role: "Barba / Skin fade",
    tag: "Premium",
    portfolio: [
      { type: "image", src: "https://images.unsplash.com/photo-1520975956510-227b6d4c6cdd?auto=format&fit=crop&w=1600&q=80" }
    ]
  },
];

const barbersGrid = document.getElementById("barbersGrid");

function barberCardTemplate(b, idx){
  return `
    <article class="barber" data-index="${idx}">
      <div class="barber__top">
        <div>
          <div class="barber__name">${b.name}</div>
          <div class="barber__role">${b.role}</div>
        </div>
        <div class="barber__chip">${b.tag}</div>
      </div>
      <div class="barber__thumb">PORTAFOLIO</div>
      <div class="barber__bottom">Click para ver fotos/videos</div>
    </article>
  `;
}

barbersGrid.innerHTML = barbers.map(barberCardTemplate).join("");

// MODAL / GALERÍA
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalMedia = document.getElementById("modalMedia");
const modalClose = document.getElementById("modalClose");
const modalBackdrop = document.getElementById("modalBackdrop");
const prevMedia = document.getElementById("prevMedia");
const nextMedia = document.getElementById("nextMedia");

let currentBarberIndex = 0;
let currentMediaIndex = 0;

function renderMedia(){
  const barber = barbers[currentBarberIndex];
  const item = barber.portfolio[currentMediaIndex];

  modalTitle.textContent = `${barber.name} • Portafolio (${currentMediaIndex + 1}/${barber.portfolio.length})`;

  if(item.type === "image"){
    modalMedia.innerHTML = `<img src="${item.src}" alt="Trabajo de ${barber.name}" />`;
  } else {
    modalMedia.innerHTML = `
      <video src="${item.src}" controls playsinline></video>
    `;
  }
}

function openModal(index){
  currentBarberIndex = index;
  currentMediaIndex = 0;
  modal.classList.add("is-open");
  document.body.style.overflow = "hidden";
  renderMedia();
}

function closeModal(){
  modal.classList.remove("is-open");
  document.body.style.overflow = "";
  modalMedia.innerHTML = "";
}

barbersGrid.addEventListener("click", (e) => {
  const card = e.target.closest(".barber");
  if(!card) return;
  openModal(Number(card.dataset.index));
});

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);

document.addEventListener("keydown", (e) => {
  if(!modal.classList.contains("is-open")) return;
  if(e.key === "Escape") closeModal();
  if(e.key === "ArrowRight") nextMedia.click();
  if(e.key === "ArrowLeft") prevMedia.click();
});

prevMedia.addEventListener("click", () => {
  const barber = barbers[currentBarberIndex];
  currentMediaIndex = (currentMediaIndex - 1 + barber.portfolio.length) % barber.portfolio.length;
  renderMedia();
});

nextMedia.addEventListener("click", () => {
  const barber = barbers[currentBarberIndex];
  currentMediaIndex = (currentMediaIndex + 1) % barber.portfolio.length;
  renderMedia();
});
