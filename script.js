// 1. Configuración de datos
const sitiosReales = [
    { nombre: "Shadow Manga", url: "https://shademanga.com/", logo: "img/placeholder.png" },
    { nombre: "Mango", url: "https://mangolibreria.com/", logo: "img/placeholder.png" },
    { nombre: "Mangadex", url: "https://mangadex.org/", logo: "img/mangadex.svg" },
    { nombre: "Olympus", url: "https://olympus.pages.dev/", logo: "img/olympus-logo.webp" },
    { nombre: "Ikigai", url: "https://ikigaimangas.com/", logo: "img/placeholder.png" }
];

const totalBotones = 36;
const elementosPorPagina = 32;
let paginaActual = 1;
const listaCompleta = [];

// Generamos los 36 datos
for (let i = 0; i < totalBotones; i++) {
    if (sitiosReales[i]) {
        listaCompleta.push(sitiosReales[i]);
    } else {
        listaCompleta.push({
            nombre: `Manga Vacío ${i + 1}`,
            url: null,
            logo: "img/sin-logo.png"
        });
    }
}

// 2. Lógica de renderizado (dibujado)
const contenedor = document.getElementById("contenedor-mangas");
const infoPagina = document.getElementById("info-pagina");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");

function mostrarPagina(numPagina) {
    contenedor.innerHTML = "";
    
    // Calculamos qué elementos mostrar
    const inicio = (numPagina - 1) * elementosPorPagina;
    const fin = inicio + elementosPorPagina;
    const itemsAMostrar = listaCompleta.slice(inicio, fin);

    itemsAMostrar.forEach(manga => {
        const enlace = manga.url ? `href="${manga.url}" target="_blank"` : "";
        const claseDeshabilitada = manga.url ? "" : "deshabilitada";
        
        contenedor.innerHTML += `
            <a ${enlace} class="tarjeta ${claseDeshabilitada}">
                <img src="${manga.logo}" class="logo-manga">
                <span class="nombre-manga">${manga.nombre}</span>
            </a>
        `;
    });

    // Actualizar botones y texto
    infoPagina.innerText = `Página ${paginaActual} de 2`;
    btnPrev.disabled = paginaActual === 1;
    btnNext.disabled = paginaActual === 2;
}

// Eventos de las flechas
btnPrev.addEventListener("click", () => {
    paginaActual--;
    mostrarPagina(paginaActual);
});

btnNext.addEventListener("click", () => {
    paginaActual++;
    mostrarPagina(paginaActual);
});

// 3. Lógica del Tema (Claro/Oscuro)
const btnTheme = document.getElementById("theme-toggle");
btnTheme.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    document.body.classList.toggle("dark-theme");
});

// Inicializar la primera vista
mostrarPagina(1);