// Array de cursos (simulado)
const cursos = [
    {
        id: 1,
        titulo: "Introducción a la Programación",
        descripcion: "Aprende los fundamentos de la programación desde cero.",
        instructor: "Juan Pérez",
        imagen: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=180&fit=crop",
        calificacion: 4,
        link: "cursos.html"
    },
    {
        id: 2,
        titulo: "Desarrollo Web",
        descripcion: "Crea páginas web con HTML y CSS.",
        instructor: "María Gómez",
        imagen: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=180&fit=crop",
        calificacion: 4,
        link: "cursos.html"
    },
    {
        id: 3,
        titulo: "Laravel Desde Cero",
        descripcion: "Aprende a como crear proyectos con Laravel desde cero.",
        instructor: "Juan Pérez",
        imagen: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=180&fit=crop",
        calificacion: 4,
        link: "cursos.html"
    },
    {
        id: 4,
        titulo: "JavaScript Avanzado",
        descripcion: "Domina conceptos avanzados de JavaScript y ES6+.",
        instructor: "Carlos Rodríguez",
        imagen: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=180&fit=crop",
        calificacion: 5,
        link: "cursos.html"
    },
    {
        id: 5,
        titulo: "Bases de Datos SQL",
        descripcion: "Aprende a diseñar y gestionar bases de datos relacionales.",
        instructor: "Ana Martínez",
        imagen: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=400&h=180&fit=crop",
        calificacion: 4,
        link: "cursos.html"
    },
    {
        id: 6,
        titulo: "Python para Data Science",
        descripcion: "Análisis de datos y machine learning con Python.",
        instructor: "Luis Torres",
        imagen: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=180&fit=crop",
        calificacion: 5,
        link: "cursos.html"
    }
];

// Función para generar estrellas según la calificación
function generarEstrellas(calificacion) {
    const estrellaLlena = '★';
    const estrellaVacia = '☆';
    let estrellas = '';
    
    for (let i = 1; i <= 5; i++) {
        if (i <= calificacion) {
            estrellas += estrellaLlena;
        } else {
            estrellas += estrellaVacia;
        }
    }
    
    return estrellas;
}

// Función para crear una tarjeta de curso
function crearTarjetaCurso(curso) {
    const article = document.createElement('article');
    article.className = 'course-card';
    
    article.innerHTML = `
        <img
            src="${curso.imagen}"
            alt="${curso.titulo}"
            class="course-thumbnail"
        />
        <div class="course-content">
            <h3 class="course-title">${curso.titulo}</h3>
            <p class="course-description">${curso.descripcion}</p>
            <p class="course-instructor">Instructor: ${curso.instructor}</p>
            <div class="course-rating">
                <span class="rating-label">Calificación:</span>
                <span class="stars">${generarEstrellas(curso.calificacion)}</span>
            </div>
            <a href="${curso.link}" class="btn-course">Ver curso</a>
        </div>
    `;
    
    return article;
}

// Función para renderizar todos los cursos
function renderizarCursos() {
    const coursesGrid = document.querySelector('.courses-grid');
    
    // Limpiar el grid (eliminar cursos "quemados")
    coursesGrid.innerHTML = '';
    
    // Crear y agregar cada tarjeta de curso
    cursos.forEach(curso => {
        const tarjeta = crearTarjetaCurso(curso);
        coursesGrid.appendChild(tarjeta);
    });
    
    console.log(`Se han renderizado ${cursos.length} cursos`);
}

// Función para agregar un nuevo curso (opcional, por si quieres agregar más)
function agregarCurso(nuevoCurso) {
    // Validar que tenga los campos necesarios
    if (!nuevoCurso.titulo || !nuevoCurso.descripcion || !nuevoCurso.instructor) {
        console.error('El curso debe tener título, descripción e instructor');
        return false;
    }
    
    // Asignar valores por defecto si no existen
    const curso = {
        id: cursos.length + 1,
        titulo: nuevoCurso.titulo,
        descripcion: nuevoCurso.descripcion,
        instructor: nuevoCurso.instructor,
        imagen: nuevoCurso.imagen || 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=180&fit=crop',
        calificacion: nuevoCurso.calificacion || 5,
        link: nuevoCurso.link || 'cursos.html'
    };
    
    // Agregar al array
    cursos.push(curso);
    
    // Re-renderizar
    renderizarCursos();
    
    console.log('Nuevo curso agregado:', curso);
    return true;
}

// Función para filtrar cursos por búsqueda
function filtrarCursos(termino) {
    const coursesGrid = document.querySelector('.courses-grid');
    coursesGrid.innerHTML = '';
    
    const terminoLower = termino.toLowerCase();
    const cursosFiltrados = cursos.filter(curso => 
        curso.titulo.toLowerCase().includes(terminoLower) ||
        curso.descripcion.toLowerCase().includes(terminoLower) ||
        curso.instructor.toLowerCase().includes(terminoLower)
    );
    
    if (cursosFiltrados.length === 0) {
        coursesGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #666;">No se encontraron cursos que coincidan con tu búsqueda.</p>';
    } else {
        cursosFiltrados.forEach(curso => {
            const tarjeta = crearTarjetaCurso(curso);
            coursesGrid.appendChild(tarjeta);
        });
    }
}

// Event listener para el buscador
const searchInput = document.querySelector('.search-container input');
if (searchInput) {
    searchInput.addEventListener('input', function(e) {
        const termino = e.target.value.trim();
        
        if (termino === '') {
            renderizarCursos(); // Mostrar todos si está vacío
        } else {
            filtrarCursos(termino);
        }
    });
}

// Inicializar: renderizar cursos cuando cargue la página
document.addEventListener('DOMContentLoaded', function() {
    renderizarCursos();
    console.log('Página cargada. Cursos disponibles:', cursos.length);
});

// Exponer funciones globalmente por si quieres usarlas desde la consola
window.agregarCurso = agregarCurso;
window.cursos = cursos;