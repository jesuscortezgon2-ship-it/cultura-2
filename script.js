// Objeto que simula una base de datos con la información de cada parcial
const infoParciales = {
    1: {
        titulo: "Primer Parcial",
        bienvenida: "Bienvenido a la sección del Primer Parcial de Cultura Digital 2.",
        temas: [
            "Introducción a la cultura digital",
            "Historia de la tecnología digital",
            "Impacto social de las redes digitales",
            "Herramientas digitales básicas"
        ],
        fecha: "Pendiente de confirmación"
    },
    2: {
        titulo: "Segundo Parcial",
        bienvenida: "Bienvenido a la sección del Segundo Parcial. Aquí profundizaremos en la creación de contenido.",
        temas: [
            "Ciudadanía digital y seguridad",
            "Creación de contenido multimedia",
            "Uso responsable de la información",
            "Plataformas de colaboración en línea"
        ],
        fecha: "15 de Octubre de 2026"
    },
    3: {
        titulo: "Tercer Parcial",
        bienvenida: "Bienvenido a la sección del Tercer Parcial. Cierre de curso y proyectos finales.",
        temas: [
            "Programación y pensamiento estructural",
            "Resolución de problemas con algoritmos",
            "Proyecto final integrador",
            "Evaluación de competencias digitales"
        ],
        fecha: "04 de Diciembre de 2026"
    }
};

// Función para cambiar dinámicamente los datos de la tarjeta
function cambiarParcial(numeroParcial, botonSeleccionado) {
    // 1. Quitar la clase 'active' de todos los botones
    const botones = document.querySelectorAll('.nav-btn');
    botones.forEach(btn => btn.classList.remove('active'));

    // 2. Añadir la clase 'active' solo al botón presionado
    botonSeleccionado.classList.add('active');

    // 3. Obtener los datos del parcial seleccionado
    const datos = infoParciales[numeroParcial];

    // 4. Actualizar el DOM (el HTML) con los nuevos datos
    document.getElementById('parcial-title').textContent = datos.titulo;
    document.getElementById('parcial-welcome').textContent = datos.bienvenida;
    document.getElementById('exam-date').textContent = datos.fecha;

    // 5. Limpiar y reconstruir la lista de temas
    const listaTemas = document.getElementById('topics-list');
    listaTemas.innerHTML = ""; // Borra los temas anteriores

    datos.temas.forEach(tema => {
        const li = document.createElement('li');
        li.innerHTML = `<span class="material-symbols-outlined icon-check">check_circle</span> ${tema}`;
        listaTemas.appendChild(li);
    });
}