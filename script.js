// --- 1. CUENTA REGRESIVA A MAYO 2027 ---
const targetDate = new Date("May 31, 2027 00:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
        document.querySelector(".countdown-grid").innerHTML = "<p>¡Llegó el gran día! 🎉</p>";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = String(days).padStart(2, "0");
    document.getElementById("hours").innerText = String(hours).padStart(2, "0");
    document.getElementById("minutes").innerText = String(minutes).padStart(2, "0");
    document.getElementById("seconds").innerText = String(seconds).padStart(2, "0");
}

setInterval(updateCountdown, 1000);
updateCountdown();

// --- 2. MENSAJES ALEATORIOS ---
const messages = [
    "Gracias por ser el mejor equipo de vida durante estos casi 20 años.",
    "Admiro muchísimo tu esfuerzo en cada turno en el hospital. ¡Eres increíble!",
    "Verte como mamá de Maia y Aria me hace enamorarme de ti cada día más.",
    "Qué suerte la mía de empezar una nueva etapa contigo en nuestro depa.",
    "Cuando las niñas se duerman, nos toca un momento solo para nosotros dos.",
    "No importa qué tan pesado sea el día, siempre encuentras la forma de sacar todo adelante.",
    "Te amo hoy mucho más que el día en que empezamos."
];

const btnMessage = document.getElementById("btn-message");
const messageBox = document.getElementById("random-message");
let lastIndex = -1;

btnMessage.addEventListener("click", () => {
    let randomIndex;
    // Evita que salga el mismo mensaje dos veces seguidas
    do {
        randomIndex = Math.floor(Math.random() * messages.length);
    } while (randomIndex === lastIndex);

    lastIndex = randomIndex;

    messageBox.style.opacity = 0;
    setTimeout(() => {
        messageBox.innerText = `"${messages[randomIndex]}"`;
        messageBox.style.opacity = 1;
    }, 200);
});
// --- 3. MODAL DE FOTOS EN LA LÍNEA DE TIEMPO ---
const modal = document.getElementById("photo-modal");
const modalImg = document.getElementById("modal-img");
const modalCaption = document.getElementById("modal-caption");
const closeModal = document.getElementById("close-modal");
const timelineCards = document.querySelectorAll(".timeline-content.clickable");

timelineCards.forEach(card => {
    card.addEventListener("click", () => {
        const imgSrc = card.getAttribute("data-img");
        const caption = card.getAttribute("data-caption") || "";

        if (imgSrc) {
            modalImg.src = imgSrc;
            modalCaption.innerText = caption;
            modal.classList.add("active");
        }
    });
});

// Cerrar al hacer click en la X
closeModal.addEventListener("click", () => {
    modal.classList.remove("active");
});

// Cerrar al hacer click fuera de la tarjeta
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active");
    }
});
// --- 4. MÚSICA DE FONDO ---
const bgMusic = document.getElementById("bg-music");
const musicToggle = document.getElementById("music-toggle");
let isPlaying = false;

// Volumen suave para que no asuste al reproducirse
bgMusic.volume = 0.4;

musicToggle.addEventListener("click", () => {
    if (isPlaying) {
        bgMusic.pause();
        musicToggle.innerText = "🎵";
        musicToggle.classList.remove("playing");
    } else {
        bgMusic.play();
        musicToggle.innerText = "⏸️";
        musicToggle.classList.add("playing");
    }
    isPlaying = !isPlaying;
});
// --- 5. PANTALLA DE BIENVENIDA + INICIO AUTOMÁTICO DE MÚSICA ---
const welcomeScreen = document.getElementById("welcome-screen");
const enterBtn = document.getElementById("enter-btn");

enterBtn.addEventListener("click", () => {
    welcomeScreen.classList.add("hidden");
    bgMusic.play().then(() => {
        isPlaying = true;
        musicToggle.innerText = "⏸️";
        musicToggle.classList.add("playing");
    }).catch(err => {
        console.log("El navegador bloqueó el audio:", err);
    });
});