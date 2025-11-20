// === Código corregido y unificado ===
// (Contenido completo listo para usar)

// ===========================
//  DROPDOWN DE ÚLTIMOS CURSOS
// ===========================

let dropdownFijo = false;

const dropdown = document.createElement("div");
dropdown.id = "dropdown-cursos";
dropdown.style.position = "absolute";
dropdown.style.background = "#fff";
dropdown.style.border = "2px solid #ddd";
dropdown.style.borderRadius = "10px";
dropdown.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
dropdown.style.padding = "15px";
dropdown.style.display = "none";
dropdown.style.zIndex = "999";
dropdown.style.minWidth = "200px";
document.body.appendChild(dropdown);

const ultimosCursos = [
    "Introducción a Kubernetes",
    "Fundamentos de Docker",
    "JavaScript Moderno",
    "Python para Principiantes",
    "Azure Functions – Nivel Básico"
];

function posicionarDropdown() {
    const rect = botonCursos.getBoundingClientRect();
    dropdown.style.top = rect.bottom + window.scrollY + 8 + "px";
    dropdown.style.left = rect.left + window.scrollX + "px";
}

function renderListaCursos() {
    dropdown.innerHTML = "";

    const title = document.createElement("h4");
    title.innerText = "Últimos Cursos";
    title.style.marginBottom = "10px";
    title.style.color = "#0066FF";
    title.style.fontWeight = "bold";
    dropdown.appendChild(title);

    ultimosCursos.forEach(curso => {
        const item = document.createElement("div");
        item.innerText = "📖 " + curso;
        item.style.padding = "6px 0";
        item.style.cursor = "pointer";
        item.style.color = "#333";

        item.addEventListener("mouseover", () => item.style.color = "#1ABC9C");
        item.addEventListener("mouseout", () => item.style.color = "#333");
        item.addEventListener("click", () => alert("Seleccionaste: " + curso));
        dropdown.appendChild(item);
    });
}

function abrirDropdown() {
    renderListaCursos();
    posicionarDropdown();
    dropdown.style.display = "block";
}

function cerrarDropdown() {
    dropdown.style.display = "none";
}

const botonCursos = document.getElementById("btn-cursos");

if (botonCursos) {
    botonCursos.addEventListener("click", () => {
        dropdownFijo = !dropdownFijo;
        dropdownFijo ? abrirDropdown() : cerrarDropdown();
    });

    botonCursos.addEventListener("mouseover", () => {
        if (!dropdownFijo) abrirDropdown();
    });

    botonCursos.addEventListener("mouseout", () => {
        if (!dropdownFijo) {
            setTimeout(() => {
                if (!dropdown.matches(":hover")) cerrarDropdown();
            }, 120);
        }
    });

    dropdown.addEventListener("mouseover", () => abrirDropdown());

    dropdown.addEventListener("mouseout", () => {
        if (!dropdownFijo) {
            setTimeout(() => {
                if (!botonCursos.matches(":hover")) cerrarDropdown();
            }, 120);
        }
    });

    document.addEventListener("click", e => {
        if (dropdownFijo && !dropdown.contains(e.target) && !botonCursos.contains(e.target)) {
            dropdownFijo = false;
            cerrarDropdown();
        }
    });

    window.addEventListener("resize", () => {
        if (dropdown.style.display === "block" && dropdownFijo) posicionarDropdown();
    });
}

// ===============================
//     POPUP DE DEJAR RESEÑA
// ===============================

const popupResena = document.createElement("div");
popupResena.id = "popup-resena";
popupResena.style.position = "fixed";
popupResena.style.top = "50%";
popupResena.style.left = "50%";
popupResena.style.transform = "translate(-50%, -50%)";
popupResena.style.background = "#fff";
popupResena.style.padding = "20px";
popupResena.style.borderRadius = "12px";
popupResena.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";
popupResena.style.width = "300px";
popupResena.style.display = "none";
popupResena.style.zIndex = "1000";
popupResena.style.textAlign = "center";

popupResena.innerHTML = `
    <h3 style="margin-bottom: 10px; color:#0066FF;">Dejar una reseña</h3>
    <textarea id="input-resena" placeholder="Escribe tu reseña aquí..." style="width:100%;height:90px;padding:8px;border:2px solid #ddd;border-radius:8px;resize:none;"></textarea>
    <p id="msg-error" style="color:red;font-size:14px;display:none;margin-top:5px;">* La reseña no puede estar vacía.</p>
    <div id="rating-stars" style="font-size:24px;margin:8px 0;cursor:pointer;display:flex;gap:8px;justify-content:center;"></div>
    <button id="btn-enviar-resena" style="margin-top:12px;background:#1ABC9C;color:#fff;padding:8px 20px;border:none;border-radius:8px;cursor:pointer;font-weight:bold;">Confirmar</button>
`;
document.body.appendChild(popupResena);

const fondoOscuro = document.createElement("div");
fondoOscuro.id = "fondo-oscuro";
fondoOscuro.style.position = "fixed";
fondoOscuro.style.top = "0";
fondoOscuro.style.left = "0";
fondoOscuro.style.width = "100%";
fondoOscuro.style.height = "100%";
fondoOscuro.style.background = "rgba(0,0,0,0.4)";
fondoOscuro.style.display = "none";
fondoOscuro.style.zIndex = "999";
document.body.appendChild(fondoOscuro);

function abrirPopupResena() {
    popupResena.style.display = "block";
    fondoOscuro.style.display = "block";
    setTimeout(activarEstrellas, 50);
}

function cerrarPopupResena() {
    popupResena.style.display = "none";
    fondoOscuro.style.display = "none";
    document.getElementById("input-resena").value = "";
    document.getElementById("msg-error").style.display = "none";
}

const btnResena = document.getElementById("btn-resena");
if (btnResena) btnResena.addEventListener("click", abrirPopupResena);

function activarEstrellas() {
    const box = document.getElementById("rating-stars");
    box.innerHTML = "";
    let calificacion = 0;

    for (let i = 1; i <= 5; i++) {
        const estrella = document.createElement("span");
        estrella.textContent = "☆";
        estrella.dataset.valor = i;

        estrella.addEventListener("mouseover", () => actualizarEstrellas(i));
        estrella.addEventListener("mouseout", () => actualizarEstrellas(calificacion));
        estrella.addEventListener("click", () => {
            calificacion = i;
            actualizarEstrellas(calificacion);
        });

        box.appendChild(estrella);
    }

    function actualizarEstrellas(valor) {
        [...box.children].forEach((e, i) => e.textContent = i < valor ? "★" : "☆");
    }
}

document.getElementById("btn-enviar-resena").addEventListener("click", () => {
    const texto = document.getElementById("input-resena").value.trim();
    const msg = document.getElementById("msg-error");

    if (!texto) {
        msg.innerText = "* La reseña no puede estar vacía.";
        msg.style.display = "block";
        return;
    }

    if (texto.length > 30) {
        msg.innerText = `* Máximo 30 caracteres. Actualmente: ${texto.length}`;
        msg.style.display = "block";
        return;
    }

    const contenedor = document.getElementById("lista-resenas");
    if (contenedor) {
        // const nueva = document.createElement("div");
        // nueva.classList.add("review-card");
        // nueva.innerHTML = `
        //     <div class="review-stars">★★★★★</div>
        //     <h4 class="review-title" style="font-weight: normal;">Usuario</h4>
        //     <p class="review-text" style="font-weight: normal;">${texto}</p>
        //     <div class="review-user">
        //         <br><br>
        //         <img src="https://ui-avatars.com/api/?name=Usuario&background=0066FF&color=fff" class="review-avatar" style="width:40px;height:40px;border-radius:50%;object-fit:cover;">
        //         <span>Usuario</span>
        //     </div>`;
        const rating = [...document.querySelectorAll("#rating-stars span")]
                .filter(e => e.textContent === "★").length;

const estrellasHTML =
    "<div class='review-stars'>" +
    "<span style='color: orange;'>★</span>".repeat(rating) +
    "☆".repeat(5 - rating) +
    "</div>";

const nueva = document.createElement("div");
nueva.classList.add("review-card");
nueva.innerHTML = `
    ${estrellasHTML}
    <h4 class="review-title" style="font-weight: normal;">Usuario</h4>
    <p class="review-text" style="font-weight: normal;">${texto}</p>
    <div class="review-user">
        <br><br>
        <img src="https://ui-avatars.com/api/?name=Usuario&background=0066FF&color=fff"
             class="review-avatar"
             style="width:40px;height:40px;border-radius:50%;object-fit:cover;">
        <span>Usuario</span>
    </div>`;

        contenedor.prepend(nueva);
    }

    alert("Reseña enviada:\n" + texto);
    cerrarPopupResena();
});

fondoOscuro.addEventListener("click", cerrarPopupResena);

// ===============================
//  NOTIFICACIÓN DE INSCRIPCIÓN
// ===============================

document.addEventListener("DOMContentLoaded", () => {
    const btnInscribir = document.getElementById("btn-inscribirse");
    if (btnInscribir) btnInscribir.addEventListener("click", () => mostrarNotificacion("¡Te has inscrito exitosamente al curso! 🎉"));
});

function mostrarNotificacion(mensaje) {
    const noti = document.createElement("div");
    noti.innerText = mensaje;
    noti.style.position = "fixed";
    noti.style.top = "20px";
    noti.style.right = "20px";
    noti.style.background = "#0066FF";
    noti.style.color = "#fff";
    noti.style.padding = "14px 22px";
    noti.style.borderRadius = "12px";
    noti.style.boxShadow = "0 6px 16px rgba(0,0,0,0.25)";
    noti.style.fontSize = "15px";
    noti.style.fontWeight = "bold";
    noti.style.opacity = "0";
    noti.style.transform = "translateY(-20px)";
    noti.style.transition = "opacity .4s ease, transform .4s ease";
    noti.style.zIndex = "9999";

    document.body.appendChild(noti);

    setTimeout(() => {
        noti.style.opacity = "1";
        noti.style.transform = "translateY(0)";
    }, 50);

    setTimeout(() => {
        noti.style.opacity = "0";
        noti.style.transform = "translateY(-25px)";
        setTimeout(() => noti.remove(), 400);
    }, 3000);
}


// === TOGGLE DE RESEÑAS ===
const btnToggle = document.getElementById("btn-toggle-reseñas");
const reseñas = document.getElementById("mostrar_reseñas");

btnToggle.addEventListener("click", () => {
    if (reseñas.style.display === "none" || reseñas.style.display === "") {
        reseñas.style.display = "block"; // mostrar
    } else {
        reseñas.style.display = "none"; // ocultar
    }
});
