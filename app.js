 // CAMBIA ESTE NÚMERO POR TU WHATSAPP REAL (Ej. 584141234567)
const MI_NUMERO_WHATSAPP = "04120687167";

// Catálogo de servicios (Puedes agregar o editar los que quieras)
const servicios = [
    {
        id: 1,
        titulo: "Cambio de Bombillos",
        categoria: "electricidad",
        descripcion: "Instalación o reemplazo seguro de bombillos, plafones o lámparas LED en techos y paredes.",
        precio: "Desde $1"
    },
    {
        id: 2,
        titulo: "Reparación de Fugas de Agua",
        categoria: "plomeria",
        descripcion: "Arreglo de tuberías rotas, llaves que gotean, sifones y conexiones de lavamanos o fregaderos.",
        precio: "Desde $15"
    },
    {
        id: 3,
        titulo: "Destape de Cañerías",
        categoria: "plomeria",
        descripcion: "Limpieza y destape rápido de desagües, pocetas y tanquillas obstruidas.",
        precio: "Desde $20"
    },
    {
        id: 4,
        titulo: "Reparación de Tomacorrientes",
        categoria: "electricidad",
        descripcion: "Cambio de enchufes quemados, interruptores dañados y revisión de cortos circuitos.",
        precio: "Desde $12"
    },
    {
        id: 5,
        titulo: "Albañilería y Friso de Paredes",
        categoria: "construccion",
        descripcion: "Reparación de grietas, resane de paredes, pegado de cerámica y remodelaciones menores.",
        precio: "Previa revisión"
    },
    {
        id: 6,
        titulo: "Impermeabilización de Techos",
        categoria: "construccion",
        descripcion: "Aplicación de manto asfáltico o pintura impermeabilizante para evitar filtraciones.",
        precio: "Previa revisión"
    }

];

const contenedor = document.getElementById("contenedor-servicios");
const modal = document.getElementById("modal-solicitud");

// Función para dibujar las tarjetas en la pantalla
function mostrarServicios(lista) {
    contenedor.innerHTML = "";
    lista.forEach(servicio => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tarjeta");
        tarjeta.innerHTML = `
            <div>
                <span class="categoria-tag">${servicio.categoria}</span>
                <h3>${servicio.titulo}</h3>
                <p>${servicio.descripcion}</p>
            </div>
            <div>
                <div class="precio">${servicio.precio}</div>
                <button class="btn-solicitar" onclick="abrirModal('${servicio.titulo}', '${servicio.precio}')">
                    Solicitar Servicio
                </button>
            </div>
        `;
        contenedor.appendChild(tarjeta);
    });
}

// Filtrar por categoría
function filtrarServicios(categoria, boton) {
    document.querySelectorAll(".btn-filtro").forEach(btn => btn.classList.remove("activo"));
    boton.classList.add("activo");

    if (categoria === "todos") {
        mostrarServicios(servicios);
    } else {
        const filtrados = servicios.filter(s => s.categoria === categoria);
        mostrarServicios(filtrados);
    }
}

// Abrir ventana emergente
function abrirModal(titulo, precio) {
    document.getElementById("titulo-servicio-modal").innerText = titulo;
    document.getElementById("precio-servicio-modal").innerText = "Tarifa referencial: " + precio;
    document.getElementById("servicio-seleccionado").value = titulo;
    modal.classList.remove("oculto");
}

// Cerrar ventana emergente
function cerrarModal() {
    modal.classList.add("oculto");
}

// Enviar datos a WhatsApp
document.getElementById("formulario-whatsapp").addEventListener("submit", function(e) {
    e.preventDefault();

    const servicio = document.getElementById("servicio-seleccionado").value;
    const nombre = document.getElementById("nombre-cliente").value;
    const direccion = document.getElementById("direccion-cliente").value;
    const detalles = document.getElementById("detalles-cliente").value;

    // Mensaje formateado que te llegará a tu WhatsApp
    const mensaje = `Hola, quiero solicitar un servicio:%0A%0A` +
                    `*Servicio:* ${servicio}%0A` +
                    `*Cliente:* ${nombre}%0A` +
                    `*Dirección:* ${direccion}%0A` +
                    `*Detalles:* ${detalles}`;

    const urlWhatsApp = `https://wa.me/${MI_NUMERO_WHATSAPP}?text=${mensaje}`;
    
    // Abre WhatsApp en una pestaña nueva o en la app del teléfono
    window.open(urlWhatsApp, "_blank");
    cerrarModal();
    this.reset();
});

// Cargar todos los servicios al iniciar la página
async function cargarServiciosDesdeJSON() {
    try {
        const respuesta = await fetch(`./servicios.json?v=${Date.now()}`);
        if (!respuesta.ok) {
            throw new Error("No se pudo cargar servicios.json");
        }
        servicios = await respuesta.json();
        mostrarServicios(servicios);
    } catch (error) {
        console.error("Error cargando servicios.json:", error);
        mostrarServicios(servicios);
    }
}

cargarServiciosDesdeJSON();