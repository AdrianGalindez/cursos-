// Simulación de login con validaciones de calidad
// --------------------------------------------------
// Reglas:
// - Correo válido (formato correcto)
// - Password mínimo 8 caracteres
// - Password oculto por defecto (manejado por HTML)
// - Mensajes de error claros
// - Simulación de login (sin backend)

// Selección del formulario
document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("form");
    const emailInput = document.querySelector('input[type="email"]');
    const passwordInput = document.querySelector('input[type="password"]');

    // Crear contenedor para mensajes
    const messageBox = document.createElement("div");
    messageBox.style.marginTop = "10px";
    messageBox.style.fontSize = "14px";
    form.appendChild(messageBox);

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Evita el envío por defecto
        messageBox.innerHTML = "";

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        // --------------------------------------------------
        // VALIDACIONES
        // --------------------------------------------------

        // Validación de correo
        const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,}$/;
        if (!emailRegex.test(email)) {
            showMessage("❌ Ingresa un correo electrónico válido.", "#ff4d4d");
            return;
        }

        // Validación de longitud del password
        if (password.length < 8) {
            showMessage("❌ La contraseña debe tener al menos 8 caracteres.", "#ff4d4d");
            return;
        }

        // Validación de contraseña segura
        const strongPass = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
        if (!strongPass.test(password)) {
            showMessage("⚠️ La contraseña debe incluir mayúsculas, minúsculas y números.", "#ffa000");
            return;
        }

        // --------------------------------------------------
        // SIMULACIÓN DE LOGIN
        // --------------------------------------------------
        // Usuario simulado
        const fakeUser = {
            email: "usuario@ejemplo.com",
            password: "Password123"
        };

        if (email === fakeUser.email && password === fakeUser.password) {
            showMessage("✔️ Inicio de sesión exitoso. Redirigiendo...", "#1ABC9C");

            setTimeout(() => {
                window.location.href = "index.html";
            }, 1500);
        } else {
            showMessage("❌ Usuario o contraseña incorrectos.", "#ff4d4d");
        }
    });

    // --------------------------------------------------
    // Función para mostrar mensajes bonitos
    // --------------------------------------------------
    function showMessage(text, color) {
        messageBox.textContent = text;
        messageBox.style.color = color;
    }
});

// ====================================================================== // 

// ===========================
//  DROPDOWN DE ÚLTIMOS CURSOS
// ===========================

let dropdownFijo = false; // controla si está fijado por clic

// Crear contenedor del dropdown dinámicamente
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

// Lista de cursos simulada
const ultimosCursos = [
    "Introducción a Kubernetes",
    "Fundamentos de Docker",
    "JavaScript Moderno",
    "Python para Principiantes",
    "Azure Functions – Nivel Básico"
];

// ===========================
//   FUNCIÓN PARA POSICIONAR
// ===========================

function posicionarDropdown() {
    const rect = botonCursos.getBoundingClientRect();

    dropdown.style.top = rect.bottom + window.scrollY + 8 + "px";   // debajo del botón
    dropdown.style.left = rect.left + window.scrollX + "px";        // alineado horizontalmente
}

// ===========================
//    RENDER DE CURSOS
// ===========================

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
        item.innerText = "• " + curso;
        item.style.padding = "6px 0";
        item.style.cursor = "pointer";
        item.style.color = "#333";

        item.addEventListener("mouseover", () => item.style.color = "#1ABC9C");
        item.addEventListener("mouseout", () => item.style.color = "#333");

        item.addEventListener("click", () => {
            alert("Seleccionaste: " + curso);
        });

        dropdown.appendChild(item);
    });
}

// ===========================
//   ABRIR / CERRAR DROPDOWN
// ===========================

function abrirDropdown() {
    renderListaCursos();
    posicionarDropdown();
    dropdown.style.display = "block";
}

function cerrarDropdown() {
    dropdown.style.display = "none";
}


// ===========================
//   BOTÓN QUE ACTIVA EL MENU
// ===========================

const botonCursos = document.getElementById("btn-cursos");

if (botonCursos) {

    // CLICK → FIJAR O DESFIJAR EL MENÚ
    botonCursos.addEventListener("click", () => {
        dropdownFijo = !dropdownFijo;

        if (dropdownFijo) abrirDropdown();
        else cerrarDropdown();
    });

    // HOVER → abrir si NO está fijado
    botonCursos.addEventListener("mouseover", () => {
        if (!dropdownFijo) abrirDropdown();
    });

    // Salida del botón → cerrar si no está fijo
    botonCursos.addEventListener("mouseout", () => {
        if (!dropdownFijo) {
            setTimeout(() => {
                if (!dropdown.matches(":hover")) cerrarDropdown();
            }, 120);
        }
    });

    // Mantener abierto al pasar dentro del dropdown
    dropdown.addEventListener("mouseover", () => abrirDropdown());

    dropdown.addEventListener("mouseout", () => {
        if (!dropdownFijo) {
            setTimeout(() => {
                if (!botonCursos.matches(":hover")) cerrarDropdown();
            }, 120);
        }
    });

    // Cerrar si se hace clic fuera
    document.addEventListener("click", (e) => {
        if (
            dropdownFijo &&
            !dropdown.contains(e.target) &&
            !botonCursos.contains(e.target)
        ) {
            dropdownFijo = false;
            cerrarDropdown();
        }
    });

    // Reposicionar si la ventana cambia de tamaño
    window.addEventListener("resize", () => {
        if (dropdown.style.display === "block" && dropdownFijo) {
            posicionarDropdown();
        }
    });

} else {
    console.warn("⚠️ No encontré el botón con id='btn-cursos'.");
}
