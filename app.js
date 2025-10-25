let tiempoTareas = 0;
let tiempoRecompensas = 0;
let tareas = [];
let recompensas = [];

const screens = document.querySelectorAll(".screen");
const navButtons = document.querySelectorAll(".nav-btn");
const sectionTitle = document.getElementById("section-title");
const homeText = document.getElementById("home-text");

// Modal
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modal-title");
const modalNombre = document.getElementById("modal-nombre");
const modalTiempo = document.getElementById("modal-tiempo");
const modalSave = document.getElementById("modal-save");
const modalCancel = document.getElementById("modal-cancel");

let currentAction = null;

function updateHomeMessage() {
  if (tiempoTareas >= tiempoRecompensas * 2) {
    homeText.textContent = "DISFRUTA DE TUS PLACERES";
  } else {
    homeText.textContent = "TIEMPO DE TRABAJAR";
  }
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    screens.forEach((s) => s.classList.remove("active"));
    navButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const target = btn.getAttribute("data-target");
    document.getElementById(target).classList.add("active");

    const titles = {
      home: "TAREAS & PLACERES",
      tareas: "TAREAS",
      recompensas: "RECOMPENSAS",
      perfil: "PERFIL",
    };
    sectionTitle.textContent = titles[target];

    if (target === "home") updateHomeMessage();
  });
});

function openModal(action, tipo) {
  currentAction = { action, tipo };
  modalTitle.textContent =
    action === "registrar"
      ? `Registrar ${tipo}`
      : `Añadir ${tipo}`;
  modal.style.display = "flex";
  modalNombre.value = "";
  modalTiempo.value = "";
}

modalCancel.addEventListener("click", () => {
  modal.style.display = "none";
});

modalSave.addEventListener("click", () => {
  const nombre = modalNombre.value.trim();
  const tiempo = parseInt(modalTiempo.value);

  if (!nombre || isNaN(tiempo) || tiempo <= 0) {
    alert("Por favor, ingresa un nombre y tiempo válidos.");
    return;
  }

  const { action, tipo } = currentAction;

  if (tipo === "tarea") {
    if (action === "registrar") tiempoTareas += tiempo;
    else tareas.push(nombre);
  } else {
    if (action === "registrar") tiempoRecompensas += tiempo;
    else recompensas.push(nombre);
  }

  modal.style.display = "none";
  updateHomeMessage();
});

// Eventos botones
document.getElementById("btn-registrar-tarea").onclick = () =>
  openModal("registrar", "tarea");

document.getElementById("btn-registrar-recompensa").onclick = () =>
  openModal("registrar", "recompensa");

document.getElementById("btn-agregar-tarea").onclick = () =>
  openModal("añadir", "tarea");

document.getElementById("btn-agregar-recompensa").onclick = () =>
  openModal("añadir", "recompensa");

document.getElementById("btn-tomar-tarea").onclick = () => {
  if (tareas.length === 0) return alert("No hay tareas guardadas.");
  const tarea = tareas[Math.floor(Math.random() * tareas.length)];
  alert(`Tarea elegida: ${tarea}`);
};

document.getElementById("btn-tomar-recompensa").onclick = () => {
  if (recompensas.length === 0) return alert("No hay recompensas guardadas.");
  const recompensa =
    recompensas[Math.floor(Math.random() * recompensas.length)];
  alert(`Recompensa elegida: ${recompensa}`);
};

// Inicia
updateHomeMessage();
