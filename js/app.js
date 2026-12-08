// ==============================
// CONFIGURACIÓN
// ==============================

const URL_SCRIPT = "https://script.google.com/macros/s/AKfycby9r5JuyPxp0iCQmCpg_FlcSPerUb6LCvkZJBetpD-m9pGCD-i3Y2PoM2u4W3ZTrCmI/exec";

const TIPOS_ESTRUCTURA = [
    "MADERA",
    "METAL"
];

let catalogos = {};
let guardando = false;
let serieConfirmada = false;

// ==============================
// ELEMENTOS HTML
// ==============================

const cedi = document.getElementById("cedi");
const activador = document.getElementById("activador");
const fecha = document.getElementById("fecha");
const modelo = document.getElementById("modelo");
const serie = document.getElementById("serie");
const to = document.getElementById("to");
const litros = document.getElementById("litros");
const agencia = document.getElementById("agencia");
const tipoEstructura = document.getElementById("tipoEstructura");

const btnRegistrar = document.getElementById("btnRegistrar");
const mensaje = document.getElementById("mensaje");

const confirmacionSerie = document.getElementById("confirmacionSerie");
const btnSerieSi = document.getElementById("btnSerieSi");
const btnSerieNo = document.getElementById("btnSerieNo");
const listaModelos = document.getElementById("listaModelos");
const listaAgencias = document.getElementById("listaAgencias");
const inputSerie = document.getElementById("serie");
const btnEscribirSerie = document.getElementById("btnEscribirSerie");


const btnIncidenciaSi = document.getElementById("btnIncidenciaSi");
const btnIncidenciaNo = document.getElementById("btnIncidenciaNo");
const incidenciaPresentada = document.getElementById("incidenciaPresentada");
const contenedorIncidencia = document.getElementById("contenedorIncidencia");
const descripcionIncidencia = document.getElementById("descripcionIncidencia");
const listaIncidencias = document.getElementById("listaIncidencias");

const incidenciasSeleccionadas = document.getElementById(
    "incidenciasSeleccionadas"
);

// Almacena las incidencias elegidas
let incidenciasElegidas = [];


const contenedorReparaciones = document.getElementById("contenedorReparaciones");
const btnReparacionesSi = document.getElementById("btnReparacionesSi");
const btnReparacionesNo = document.getElementById("btnReparacionesNo");
const reparacionesPresentada = document.getElementById("reparacionesPresentada");




// ==========================================
// INCIDENCIAS MÚLTIPLES
// ==========================================

// Seleccionar SÍ en incidencia
btnIncidenciaSi.addEventListener("click", () => {

    incidenciaPresentada.value = "SI";

    contenedorIncidencia.classList.remove("oculto");
    contenedorReparaciones.classList.remove("oculto");

    descripcionIncidencia.required = true;

    btnIncidenciaSi.classList.add("seleccionado");
    btnIncidenciaNo.classList.remove("seleccionado");

    descripcionIncidencia.focus();

    validarFormulario();
});


// Seleccionar NO en incidencia
btnIncidenciaNo.addEventListener("click", () => {

    incidenciaPresentada.value = "NO";

    contenedorIncidencia.classList.add("oculto");
    contenedorReparaciones.classList.add("oculto");

    descripcionIncidencia.required = false;
    descripcionIncidencia.value = "";

    incidenciasElegidas = [];
    renderizarIncidencias();

    reparacionesPresentada.value = "";

    btnReparacionesSi.classList.remove("seleccionado");
    btnReparacionesNo.classList.remove("seleccionado");

    btnIncidenciaNo.classList.add("seleccionado");
    btnIncidenciaSi.classList.remove("seleccionado");

    validarFormulario();
});


// ==========================================
// BUSCADOR DE INCIDENCIAS
// ==========================================

function obtenerCatalogoIncidencias() {

    return (catalogos.incidencias || [])
        .map(item => String(item).trim())
        .filter(Boolean);

}


function normalizarIncidencia(texto) {

    return String(texto || "")
        .trim()
        .toLocaleLowerCase("es");

}


// Mostrar sugerencias
descripcionIncidencia.addEventListener("input", () => {

    const texto = descripcionIncidencia.value.trim();

    listaIncidencias.innerHTML = "";

    if (!texto) {
        listaIncidencias.classList.add("oculto");
        return;
    }

    const seleccionadas = incidenciasElegidas.map(
        normalizarIncidencia
    );

    const coincidencias = obtenerCatalogoIncidencias()
        .filter(nombre =>
            nombre.toLocaleLowerCase("es").includes(
                texto.toLocaleLowerCase("es")
            )
        )
        .filter(nombre =>
            !seleccionadas.includes(normalizarIncidencia(nombre))
        )
        .slice(0, 10);

    coincidencias.forEach(nombre => {

        const opcion = document.createElement("div");

        opcion.className = "opcion-buscador";
        opcion.textContent = nombre;

        opcion.addEventListener("click", () => {
            agregarIncidencia(nombre);
        });

        listaIncidencias.appendChild(opcion);

    });

    listaIncidencias.classList.remove("oculto");

    validarFormulario();

});


// ==========================================
// AGREGAR INCIDENCIA
// ==========================================

function agregarIncidencia(texto) {

    const nombre = String(texto || "").trim();

    if (!nombre) return;

    const yaExiste = incidenciasElegidas.some(
        item =>
            normalizarIncidencia(item) ===
            normalizarIncidencia(nombre)
    );

    if (yaExiste) {
        descripcionIncidencia.value = "";
        listaIncidencias.classList.add("oculto");
        validarFormulario();
        return;
    }

    incidenciasElegidas.push(nombre);

    descripcionIncidencia.value = "";

    listaIncidencias.innerHTML = "";
    listaIncidencias.classList.add("oculto");

    renderizarIncidencias();

    descripcionIncidencia.focus();

    validarFormulario();

}


// ==========================================
// MOSTRAR INCIDENCIAS SELECCIONADAS
// ==========================================

function renderizarIncidencias() {

    incidenciasSeleccionadas.innerHTML = "";

    incidenciasElegidas.forEach((nombre, indice) => {

        const etiqueta = document.createElement("div");

        etiqueta.className = "incidencia-tag";

        const texto = document.createElement("span");
        texto.textContent = nombre;

        const eliminar = document.createElement("button");

        eliminar.type = "button";
        eliminar.textContent = "×";
        eliminar.setAttribute(
            "aria-label",
            "Eliminar incidencia " + nombre
        );

        eliminar.addEventListener("click", () => {

            incidenciasElegidas.splice(indice, 1);

            renderizarIncidencias();

            validarFormulario();

        });

        etiqueta.appendChild(texto);
        etiqueta.appendChild(eliminar);

        incidenciasSeleccionadas.appendChild(etiqueta);

    });

}


// ==========================================
// ENTER Y COMA PARA AGREGAR
// ==========================================

descripcionIncidencia.addEventListener("keydown", evento => {

    if (
        evento.key === "Enter" ||
        evento.key === ","
    ) {

        evento.preventDefault();

        const texto = descripcionIncidencia.value
            .replace(/,/g, "")
            .trim();

        if (texto) {
            agregarIncidencia(texto);
        }

    }

});


// Cerrar sugerencias al hacer clic fuera
document.addEventListener("click", evento => {

    if (
        !descripcionIncidencia.contains(evento.target) &&
        !listaIncidencias.contains(evento.target)
    ) {

        listaIncidencias.classList.add("oculto");

    }

});


// ==========================================
// SELECCIONAR SÍ EN REPARACIONES
// ==========================================

btnReparacionesSi.addEventListener("click", () => {

    reparacionesPresentada.value = "SI";

    btnReparacionesSi.classList.add("seleccionado");
    btnReparacionesNo.classList.remove("seleccionado");

    validarFormulario();

});


// ==========================================
// SELECCIONAR NO EN REPARACIONES
// ==========================================

btnReparacionesNo.addEventListener("click", () => {

    reparacionesPresentada.value = "NO";

    btnReparacionesNo.classList.add("seleccionado");
    btnReparacionesSi.classList.remove("seleccionado");

    validarFormulario();

});






btnEscribirSerie.addEventListener("click", () => {

    inputSerie.removeAttribute("readonly");

    inputSerie.value = "";

    serieConfirmada = false;

    confirmacionSerie.classList.add("oculto");

    inputSerie.focus();

});

inputSerie.addEventListener("blur", () => {

    const valor = inputSerie.value
        .trim()
        .replace(/\s+/g, "")
        .toUpperCase();

    inputSerie.value = valor;

    if (valor === "") {
        return;
    }

    if (!esVINValido(valor)) {
        mostrarMensaje(
            "error",
            "El VIN debe tener 17 caracteres válidos."
        );

        serieConfirmada = false;
        validarFormulario();
        return;
    }

    confirmacionSerie.classList.remove("oculto");

});


// ==============================
// INICIO
// ==============================

document.addEventListener("DOMContentLoaded", () => {
    colocarFechaActual();
    cargarTiposEstructura();
    cargarCatalogos();
    escucharCambios();
    validarFormulario();
});


// ==============================
// FECHA ACTUAL
// ==============================

function colocarFechaActual() {
    const hoy = new Date();
    const yyyy = hoy.getFullYear();
    const mm = String(hoy.getMonth() + 1).padStart(2, "0");
    const dd = String(hoy.getDate()).padStart(2, "0");

    fecha.value = `${yyyy}-${mm}-${dd}`;
}


// ==============================
// TIPO DE ESTRUCTURA
// ==============================

function cargarTiposEstructura() {
    tipoEstructura.innerHTML = `<option value="">Seleccionar</option>`;

    TIPOS_ESTRUCTURA.forEach(tipo => {
        const option = document.createElement("option");
        option.value = tipo;
        option.textContent = tipo;
        tipoEstructura.appendChild(option);
    });
}


// ==============================
// CATÁLOGOS
// ==============================


async function cargarCatalogos() {
    const CACHE_KEY = "activaciones_catalogos";
    const CACHE_TIME = 1000 * 60 * 30; // 30 minutos

    let cacheValido = false;

    // ==========================================
    // 1. CARGAR CACHÉ INMEDIATAMENTE
    // ==========================================

    try {
        const cacheGuardado = localStorage.getItem(CACHE_KEY);

        if (cacheGuardado) {
            const cache = JSON.parse(cacheGuardado);
            const tiempoActual = Date.now();
            const timestamp = Number(cache.timestamp);
            const edadCache = tiempoActual - timestamp;

            cacheValido =
                cache.data &&
                Array.isArray(cache.data.cedis) &&
                Array.isArray(cache.data.modelos) &&
                Array.isArray(cache.data.usuarios) &&
                Array.isArray(cache.data.agencias) &&
                Number.isFinite(timestamp) &&
                edadCache >= 0 &&
                edadCache <= CACHE_TIME;

            if (cacheValido) {
                console.log("⚡ Catálogos cargados desde caché.");

                catalogos = cache.data;

                llenarSelect(
                    cedi,
                    catalogos.cedis,
                    "CEDI",
                    "CEDI"
                );

                llenarDatalistModelos(
                    catalogos.modelos
                );

                prepararCambioCedi();

                cargarActivadoresPorCedi();
                cargarAgenciasPorCedi();

                validarFormulario();
            } else {
                console.warn(
                    "El caché no existe, está vencido o tiene datos incompletos."
                );
            }
        }
    } catch (error) {
        cacheValido = false;

        console.warn(
            "No se pudo leer el caché:",
            error
        );
    }

    // ==========================================
    // 2. ACTUALIZAR EN SEGUNDO PLANO
    // ==========================================

    try {
        console.log(
            "🌐 Actualizando catálogos en segundo plano..."
        );

        const respuesta = await fetch(
            `${URL_SCRIPT}?action=catalogos`
        );

        if (!respuesta.ok) {
            throw new Error(
                `Error HTTP ${respuesta.status}`
            );
        }

        const data = await respuesta.json();

        if (
            !data.ok ||
            !Array.isArray(data.cedis) ||
            !Array.isArray(data.modelos) ||
            !Array.isArray(data.usuarios) ||
            !Array.isArray(data.agencias)
        ) {
            throw new Error(
                "La respuesta de catálogos está incompleta."
            );
        }

        // ==========================================
        // 3. GUARDAR VALORES ACTUALES
        // ==========================================

        const cediActual = cedi.value;
        const activadorActual = activador.value;
        const agenciaActual = agencia.value;
        const modeloActual = modelo.value;

        // ==========================================
        // 4. GUARDAR DATOS ACTUALIZADOS
        // ==========================================

        catalogos = data;

        try {
            localStorage.setItem(
                CACHE_KEY,
                JSON.stringify({
                    timestamp: Date.now(),
                    data: data
                })
            );

            console.log(
                "✓ Catálogos actualizados en caché."
            );
        } catch (error) {
            console.warn(
                "No se pudo guardar el caché:",
                error
            );
        }

        // ==========================================
        // 5. ACTUALIZAR CEDI
        // ==========================================

        llenarSelect(
            cedi,
            data.cedis,
            "CEDI",
            "CEDI"
        );

        if (
            cediActual &&
            data.cedis.some(
                item => item.CEDI === cediActual
            )
        ) {
            cedi.value = cediActual;
        }

        // ==========================================
        // 6. ACTUALIZAR MODELOS
        // ==========================================

        llenarDatalistModelos(data.modelos);
        modelo.value = modeloActual;

        // ==========================================
        // 7. ACTUALIZAR ACTIVADORES
        // ==========================================

        cargarActivadoresPorCedi();

        if (activadorActual) {
            const activadorExiste = data.usuarios.some(
                item =>
                    item.CEDI === cedi.value &&
                    item.ACTIVADOR === activadorActual
            );

            if (activadorExiste) {
                activador.value = activadorActual;
            }
        }

        // ==========================================
        // 8. ACTUALIZAR AGENCIAS
        // ==========================================

        cargarAgenciasPorCedi();

        agencia.value = agenciaActual;

        // ==========================================
        // 9. VALIDAR FORMULARIO
        // ==========================================

        prepararCambioCedi();
        validarFormulario();

        console.log(
            "✓ Catálogos sincronizados correctamente."
        );

    } catch (error) {
        console.warn(
            "No se pudieron actualizar los catálogos:",
            error
        );

        if (cacheValido) {
            console.log(
                "Se continúa utilizando el caché válido."
            );
        } else {
            mostrarMensaje(
                "error",
                "No se pudieron cargar los catálogos. Verifica tu conexión e intenta nuevamente."
            );
        }
    }
}



// =====================================================
// CAMBIO DE CEDI
// =====================================================

function prepararCambioCedi() {

    /*
        Evitamos agregar el mismo listener
        varias veces.
    */

    if (cedi.dataset.listenerActivo === "true") {
        return;
    }


    cedi.dataset.listenerActivo = "true";


    cedi.addEventListener(
        "change",
        () => {

            cargarActivadoresPorCedi();

            cargarAgenciasPorCedi();

            validarFormulario();

        }
    );

}

function llenarSelect(select, datos, campoValor, campoTexto) {
    select.innerHTML = `<option value="">Seleccionar</option>`;

    datos.forEach(item => {
        const option = document.createElement("option");
        option.value = item[campoValor];
        option.textContent = item[campoTexto];
        select.appendChild(option);
    });
}


//funcion para buscar agencia manualmente
// ==============================
// BUSCADOR
// ==============================

function activarBuscador(input, lista, opciones) {

    // Guardamos las opciones actuales
    input._opcionesBuscador = opciones;

    // Si este buscador ya tiene listeners,
    // solamente actualizamos sus opciones.
    if (input.dataset.buscadorActivo === "true") {
        return;
    }

    input.dataset.buscadorActivo = "true";

    input.addEventListener("input", () => {

        const texto =
            input.value.trim().toUpperCase();

        lista.innerHTML = "";

        if (texto === "") {
            lista.classList.add("oculto");
            return;
        }

        const opcionesActuales =
            input._opcionesBuscador || [];

        const coincidencias =
            opcionesActuales
                .filter(opcion =>
                    opcion.toUpperCase().includes(texto)
                )
                .slice(0, 10);

        if (coincidencias.length === 0) {
            lista.classList.add("oculto");
            return;
        }

        coincidencias.forEach(opcion => {

            const item =
                document.createElement("div");

            item.className =
                "opcion-buscador";

            item.textContent = opcion;

            item.onclick = () => {

                input.value = opcion;

                lista.innerHTML = "";
                lista.classList.add("oculto");

                validarFormulario();
            };

            lista.appendChild(item);

        });

        lista.classList.remove("oculto");

    });


    document.addEventListener("click", e => {

        if (
            !input.contains(e.target) &&
            !lista.contains(e.target)
        ) {
            lista.classList.add("oculto");
        }

    });

}



function cargarActivadoresPorCedi() {
    const cediSeleccionado = cedi.value;

    const filtrados = catalogos.usuarios.filter(item =>
        item.CEDI === cediSeleccionado
    );

    llenarSelect(activador, filtrados, "ACTIVADOR", "ACTIVADOR");
}

function cargarAgenciasPorCedi() {
    const cediSeleccionado = cedi.value;

    agencia.value = "";
    listaAgencias.innerHTML = "";
    listaAgencias.classList.add("oculto");

    const agenciasOrdenadas = catalogos.agencias
        .filter(item => item.CEDI === cediSeleccionado)
        .map(item => item.AGENCIA)
        .filter(nombre => nombre)
        .sort((a, b) => a.localeCompare(b, "es"));

    activarBuscador(
        agencia,
        listaAgencias,
        agenciasOrdenadas
    );
}

// funcion para que los  modelos se llenen solos
function llenarDatalistModelos(datos) {

    const modelosOrdenados = datos
        .map(item => item.MODELO)
        .filter(modelo => modelo)
        .sort((a, b) => a.localeCompare(b, "es"));

    activarBuscador(
        modelo,
        listaModelos,
        modelosOrdenados
    );

}

// ==============================
// VALIDACIONES
// ==============================

function validarFormulario() {
    if (guardando) {
        btnRegistrar.disabled = true;
        return;
    }

            const litrosValor = Number(litros.value);

        const valido =
            cedi.value.trim() !== "" &&
            activador.value.trim() !== "" &&
            fecha.value.trim() !== "" &&
            modelo.value.trim() !== "" &&
            serie.value.trim() !== "" &&
            serieConfirmada &&
            to.value.trim() !== "" &&
            agencia.value.trim() !== "" &&
            tipoEstructura.value.trim() !== "" &&
            litros.value.trim() !== "" &&
            !isNaN(litrosValor) &&
            litrosValor >= 0 &&
            litrosValor <= 9 &&
            incidenciaPresentada.value !== "" &&
            (
                incidenciaPresentada.value === "NO" ||
                (
                    incidenciaPresentada.value === "SI" &&
                    incidenciasElegidas.length > 0 &&
                    descripcionIncidencia.value.trim() === "" &&
                    reparacionesPresentada.value !== ""
                )
            );

        btnRegistrar.disabled = !valido;
}

function escucharCambios() {
    const campos = [
        cedi,
        activador,
        fecha,
        modelo,
        serie,
        to,
        litros,
        agencia,
        tipoEstructura
    ];

    campos.forEach(campo => {
        campo.addEventListener("input", validarFormulario);
        campo.addEventListener("change", validarFormulario);
    });
}

btnSerieSi.addEventListener("click", () => {

    const valor = serie.value
        .trim()
        .replace(/\s+/g, "")
        .toUpperCase();

    serie.value = valor;

    if (valor === "") {
        mostrarMensaje(
            "error",
            "Ingresa un VIN antes de continuar."
        );
        return;
    }

    if (!esVINValido(valor)) {
        mostrarMensaje(
            "error",
            "El VIN debe tener 17 caracteres válidos."
        );
        return;
    }

    serie.readOnly = true;

    serieConfirmada = true;

    confirmacionSerie.classList.add("oculto");

    validarFormulario();

});

btnSerieNo.addEventListener("click", () => {

    serieConfirmada = false;

    serie.readOnly = false;

    serie.focus();
    serie.select();

    confirmacionSerie.classList.add("oculto");

    mostrarMensaje(
        "error",
        "Corrige la serie manualmente y continúa."
    );

    validarFormulario();

});


                // ==============================
// REGISTRAR ACTIVACIÓN
// ==============================

btnRegistrar.addEventListener("click", registrarActivacion);


// ==============================
// UTILIDADES DE REGISTRO
// ==============================

function esperar(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}


function generarRequestId() {

    if (
        window.crypto &&
        typeof window.crypto.randomUUID === "function"
    ) {
        return window.crypto.randomUUID();
    }

    return (
        Date.now().toString(36) +
        "-" +
        Math.random().toString(36).substring(2, 12)
    );
}


const COLA_KEY = "activaciones_cola_pendientes";

const enEnvio = new Set();

function leerCola() {
    const contenido = localStorage.getItem(COLA_KEY);

    if (!contenido) return [];

    const cola = JSON.parse(contenido);

    if (!Array.isArray(cola)) {
        throw new Error("La cola de activaciones tiene un formato inválido.");
    }

    return cola;
}

function guardarCola(cola) {
    const contenido = JSON.stringify(cola);

    localStorage.setItem(COLA_KEY, contenido);

    // Comprobar que realmente quedó almacenada
    const verificacion = localStorage.getItem(COLA_KEY);

    if (verificacion !== contenido) {
        throw new Error("No se pudo verificar el guardado de las activaciones.");
    }

    return true;
}

function encolar(item) {
    const cola = leerCola();

    // Evitar agregar dos veces la misma solicitud
    if (!cola.some(x => x.requestId === item.requestId)) {
        cola.push(item);
    }

    guardarCola(cola);

    return true;
}


function quitarDeCola(requestId) {
    try {
        const cola = leerCola().filter(
            x => x.requestId !== requestId
        );

        guardarCola(cola);

        return true;

    } catch (error) {
        console.error(
            "No se pudo actualizar la cola:",
            error
        );

        mostrarMensaje(
            "error",
            "El servidor respondió, pero no se pudo limpiar la copia guardada en este teléfono. La activación podría volver a verificarse automáticamente. No borres los datos del navegador.",
            15000
        );

        return false;
    }
}


// Un solo intento, con timeout. Devuelve: ok | duplicada | definitivo | reintentar
async function enviarActivacion(item) {

    // Si este registro ya se está enviando, no lo mandes otra vez
    if (enEnvio.has(item.requestId)) {
        return { estado: "reintentar" };
    }

    enEnvio.add(item.requestId);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);

    try {
        const respuesta = await fetch(URL_SCRIPT, {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
            body: new URLSearchParams({ action: "registrar", ...item }).toString(),
            cache: "no-store",
            signal: controller.signal
        });

        if (!respuesta.ok) return { estado: "reintentar" };

        const data = await respuesta.json();
        
            if (data.ok) {
                return { estado: "ok", data };
            }

            if (data.duplicada) {
                return { estado: "duplicada", data };
            }

            // El servidor confirmó que ya existe un respaldo pendiente.
            // No es necesario reenviar desde el teléfono.
            if (data.pendiente) {
                return { estado: "pendiente_servidor", data };
            }

            if (data.reintentar) {
                return { estado: "reintentar", data };
            }

            return { estado: "definitivo", data };

                    
        
        

    } catch (e) {
        return { estado: "reintentar" };

    } finally {
        clearTimeout(timer);
        enEnvio.delete(item.requestId);
    }
}


let vaciandoCola = false;

async function vaciarCola() {

    if (vaciandoCola) return;

    vaciandoCola = true;

    try {

        let cola;

        // Leer la cola de forma controlada
        try {

            cola = leerCola();

        } catch (error) {

            console.error(
                "No se pudo leer la cola de activaciones:",
                error
            );

            mostrarMensaje(
                "error",
                "No se pudo leer la copia de las activaciones guardadas en este teléfono. No borres los datos del navegador. Es necesario revisar la información almacenada.",
                15000
            );

            return;
        }

        for (const item of cola) {

            // Evitar procesar registros incompletos
            if (!item || !item.requestId) {
                console.error(
                    "Se encontró un registro inválido en la cola:",
                    item
                );
                continue;
            }

            const r = await enviarActivacion(item);

            // Si hay un error temporal, conservar el registro
            if (r.estado === "reintentar") {
                continue;
            }

            // El servidor confirmó que existe un respaldo pendiente
            if (r.estado === "pendiente_servidor") {

                if (!quitarDeCola(item.requestId)) {
                    continue;
                }

                mostrarMensaje(
                    "exito",
                    `La activación de la serie ${item.serie} quedó respaldada en el servidor y se recuperará automáticamente.`,
                    12000
                );

                continue;
            }

            // Solo retirar registros cuando el servidor respondió
            // con un resultado definitivo
            if (
                r.estado === "ok" ||
                r.estado === "duplicada" ||
                r.estado === "definitivo"
            ) {

                if (!quitarDeCola(item.requestId)) {
                    continue;
                }

                if (r.estado === "duplicada" || r.estado === "definitivo") {

                    mostrarMensaje(
                        "error",
                        `La activación de la serie ${item.serie} no se registró: ` +
                        ((r.data && r.data.mensaje) || "error desconocido"),
                        20000
                    );

                } else if (r.estado === "ok") {

                    mostrarMensaje(
                        "exito",
                        `La activación de la serie ${item.serie} se registró correctamente.`,
                        5000
                    );

                }
            }
        }

    } catch (error) {

        console.error(
            "Error inesperado al procesar la cola:",
            error
        );

        mostrarMensaje(
            "error",
            "Ocurrió un problema al procesar las activaciones pendientes. Se conservarán para intentar nuevamente.",
            12000
        );

    } finally {

        vaciandoCola = false;

    }
}

document.addEventListener("DOMContentLoaded", vaciarCola);
window.addEventListener("online", vaciarCola);
setInterval(vaciarCola, 30000);





// ==============================
// REGISTRAR ACTIVACIÓN
// ==============================

async function registrarActivacion() {

    if (guardando) return;

    const litrosValor = Number(litros.value);

    if (litrosValor > 9 || litrosValor < 0 || isNaN(litrosValor)) {
        mostrarMensaje("error", "Los litros de gasolina deben ser de 0 a 9.");
        validarFormulario();
        return;
    }

    if (!serieConfirmada) {
        mostrarMensaje("error", "Confirma la serie antes de registrar la activación.");
        return;
    }

    guardando = true;
    btnRegistrar.disabled = true;
    btnRegistrar.textContent = "Guardando...";

    try {

        const item = {
            requestId: generarRequestId(),
            modelo: modelo.value.trim(),
            serie: serie.value.trim().replace(/\s+/g, "").toUpperCase(),
            to: to.value.trim(),
            litrosGasolina: litros.value.trim(),
            fechaActivacion: fecha.value,
            agencia: agencia.value.trim(),
            cedi: cedi.value.trim(),
            tipoEstructura: tipoEstructura.value.trim(),
            activador: activador.value.trim(),
            incidenciaFalla: incidenciaPresentada.value === "SI"
            ? incidenciasElegidas.join("\n")
            : "NO",
            reparacionesPresentada: incidenciaPresentada.value === "SI"
                ? reparacionesPresentada.value
                : "NO"
        };

        
            // 1. Primero guardar y verificar la información en el teléfono
            try {
                encolar(item);

            } catch (error) {
                console.error("Error al guardar la cola local:", error);

                mostrarMensaje(
                    "error",
                    "No se pudo guardar una copia de la activación en este teléfono. Tus datos siguen en el formulario. No cierres la aplicación e intenta nuevamente.",
                    15000
                );

                return;
            }

            // 2. Después intentar enviarla al servidor
            const r = await enviarActivacion(item);


if (r.estado === "ok") {

    const colaLimpia = quitarDeCola(item.requestId);

    if (colaLimpia) {
        mostrarMensaje(
            "exito",
            r.data.repetido
                ? "La activación ya había sido registrada correctamente."
                : "Activación guardada correctamente.",
            5000
        );
    }

    limpiarFormulario();

} else if (r.estado === "pendiente_servidor") {

    const colaLimpia = quitarDeCola(item.requestId);

    if (colaLimpia) {
        mostrarMensaje(
            "exito",
            "La activación quedó respaldada en el servidor y se recuperará automáticamente.",
            12000
        );
    }

    limpiarFormulario();

} else if (r.estado === "duplicada" || r.estado === "definitivo") {

    const colaLimpia = quitarDeCola(item.requestId);

    if (colaLimpia) {
        mostrarMensaje(
            "error",
            r.data.mensaje || "No se pudo registrar la activación.",
            15000
        );
    }

} else {

    // Se queda en la cola y se reenvía sola
    mostrarMensaje(
        "error",
        "Sin conexión o servidor ocupado. La activación quedó guardada en este teléfono y se enviará automáticamente.",
        15000
    );
    limpiarFormulario();
}



    } finally {

        guardando = false;
        btnRegistrar.textContent = "Registrar activación";
        validarFormulario();
    }
}


// ==============================
// LIMPIAR FORMULARIO
// ==============================

function limpiarFormulario() {
    modelo.value = "";
    serie.value = "";
    to.value = "";
    litros.value = "";
    agencia.value = "";
    tipoEstructura.value = "";

    serieConfirmada = false;

    serie.readOnly = true;
    confirmacionSerie.classList.add("oculto");

    // Restablecer incidencia
    incidenciaPresentada.value = "";
    descripcionIncidencia.value = "";
    incidenciasElegidas = [];
    renderizarIncidencias();

    listaIncidencias.innerHTML = "";
    listaIncidencias.classList.add("oculto");
    descripcionIncidencia.required = false;

    contenedorIncidencia.classList.add("oculto");
    btnIncidenciaSi.classList.remove("seleccionado");
    btnIncidenciaNo.classList.remove("seleccionado");

    // Restablecer reparaciones
    reparacionesPresentada.value = "";
    contenedorReparaciones.classList.add("oculto");

    btnReparacionesSi.classList.remove("seleccionado");
    btnReparacionesNo.classList.remove("seleccionado");

    validarFormulario();
}


// ==============================
// MENSAJES
// ==============================

let timerMensaje;

function mostrarMensaje(tipo, texto, duracion = 3500) {
    clearTimeout(timerMensaje);
    mensaje.className = `mensaje ${tipo}`;
    mensaje.textContent = texto;
    timerMensaje = setTimeout(() => {
        mensaje.className = "mensaje";
        mensaje.textContent = "";
    }, duracion);
}



const pantallaAcceso =
    document.getElementById("pantallaAcceso");

const btnAccesoActivador =
    document.getElementById("btnAccesoActivador");

const btnAccesoJefe =
    document.getElementById("btnAccesoJefe");

const pantallaFormulario =
    document.getElementById("pantallaFormulario");

const pantallaHistorial =
    document.getElementById("pantallaHistorial");



const btnMenu = document.getElementById("btnMenu");
const menuOpciones = document.getElementById("menuOpciones");
const btnHistorial = document.getElementById("btnHistorial");
const btnVolverFormulario = document.getElementById("btnVolverFormulario");


const filtrosHistorialActivador = document.getElementById("filtrosHistorialActivador");
const filtrosHistorialJefe = document.getElementById("filtrosHistorialJefe");


const selectorJefe = document.getElementById("selectorJefe");


const historialCediActivador = document.getElementById("historialCediActivador");
const historialTecnicoActivador = document.getElementById("historialTecnicoActivador");
const historialFechaInicioActivador = document.getElementById("historialFechaInicioActivador");
const historialFechaFinActivador = document.getElementById("historialFechaFinActivador");
const btnBuscarHistorialActivador = document.getElementById("btnBuscarHistorialActivador");
const resultadoHistorialActivador = document.getElementById("resultadoHistorialActivador");


const historialTecnico = document.getElementById("historialTecnico");
const historialFechaInicio = document.getElementById("historialFechaInicio");
const historialFechaFin = document.getElementById("historialFechaFin");

const historialModeloJefe =  document.getElementById("historialModeloJefe");

const listaModelosHistorialJefe = document.getElementById("listaModelosHistorialJefe");
const btnBuscarHistorial = document.getElementById("btnBuscarHistorial");
const resultadoHistorial = document.getElementById("resultadoHistorial");

const tituloHistorial = document.getElementById("tituloHistorial");

let rolHistorialActual = "";
let cediJefeActual = "";


 // ==========================================
 // ACCESO PRINCIPAL
 // ==========================================

btnAccesoActivador.addEventListener("click", () => {
    rolHistorialActual = "ACTIVADOR";

    pantallaAcceso.classList.add("oculto");
    pantallaHistorial.classList.add("oculto");
    pantallaFormulario.classList.remove("oculto");
});

btnAccesoJefe.addEventListener("click", () => {
    rolHistorialActual = "JEFE";

    pantallaAcceso.classList.add("oculto");
    pantallaFormulario.classList.add("oculto");
    pantallaHistorial.classList.remove("oculto");

    filtrosHistorialActivador.classList.add("oculto");
    filtrosHistorialJefe.classList.remove("oculto");

    tituloHistorial.textContent = "Historial de activaciones";

    prepararHistorialJefe();
});

// ==========================================
// MENÚ
// ==========================================

btnMenu.addEventListener("click", () => {
    menuOpciones.style.display =
        menuOpciones.style.display === "block"
            ? "none"
            : "block";
});

// ==========================================
// ABRIR HISTORIAL DEL ACTIVADOR
// ==========================================

btnHistorial.addEventListener("click", () => {
    rolHistorialActual = "ACTIVADOR";

    menuOpciones.style.display = "none";
    pantallaFormulario.classList.add("oculto");
    pantallaHistorial.classList.remove("oculto");

    filtrosHistorialJefe.classList.add("oculto");
    filtrosHistorialActivador.classList.remove("oculto");

    tituloHistorial.textContent = "Mi historial de activaciones";

    prepararHistorialActivador();
});

// ==========================================
// VOLVER
// ==========================================

btnVolverFormulario.addEventListener("click", () => {
    pantallaHistorial.classList.add("oculto");
    resultadoHistorial.innerHTML = "";
    resultadoHistorialActivador.innerHTML = "";

    if (rolHistorialActual === "JEFE") {
        pantallaAcceso.classList.remove("oculto");
    } else {
        pantallaFormulario.classList.remove("oculto");
    }
});

// ==========================================
// CAMBIO DE CEDI DEL ACTIVADOR
// ==========================================

historialCediActivador.addEventListener("change", () => {
    cargarTecnicosHistorial();
    resultadoHistorialActivador.innerHTML = "";
});

// ==========================================
// BOTONES DE BÚSQUEDA
// ==========================================

btnBuscarHistorialActivador.addEventListener(
    "click",
    buscarHistorialActivador
);

btnBuscarHistorial.addEventListener(
    "click",
    buscarHistorial
);


selectorJefe.addEventListener("change", () => {
    const nombreSeleccionado = selectorJefe.value;

    const jefeSeleccionado = catalogos.usuarios.find(item =>
        String(item.ACTIVADOR || "").trim() === nombreSeleccionado &&
        String(item.ROL || "").trim().toUpperCase() ===
        "JEFE DE ACTIVACIONES"
    );

    cediJefeActual = jefeSeleccionado
        ? String(jefeSeleccionado.CEDI || "").trim()
        : "";

    historialTecnico.value = "";
    resultadoHistorial.innerHTML = "";

    const listaActivadoresJefe =
        document.getElementById("listaActivadoresJefe");

    listaActivadoresJefe.innerHTML = "";

    if (!cediJefeActual) return;

    const activadoresJefe = catalogos.usuarios.filter(item =>
        String(item.CEDI || "").trim().toUpperCase() ===
            cediJefeActual.toUpperCase() &&
        String(item.ROL || "").trim().toUpperCase() === "ACTIVADOR"
    );

    activadoresJefe.forEach(item => {
        const nombre = String(item.ACTIVADOR || "").trim();
        if (!nombre) return;

        const opcion = document.createElement("option");
        opcion.value = nombre;
        listaActivadoresJefe.appendChild(opcion);
    });
});




 // ==========================================
 // CARGAR FILTROS DEL ACTIVADOR
 // ==========================================

function prepararHistorialActivador() {
    if (!catalogos.cedis || !catalogos.usuarios) return;

    filtrosHistorialActivador.classList.remove("oculto");
    filtrosHistorialJefe.classList.add("oculto");

    llenarSelect(
        historialCediActivador,
        catalogos.cedis,
        "CEDI",
        "CEDI"
    );

    historialCediActivador.value = cedi.value || "";

    if (!historialCediActivador.value) {
        historialCediActivador.value = "";
    }

    cargarTecnicosHistorial();

    historialTecnicoActivador.value = "";

    establecerFechasHistorial(
        historialFechaInicioActivador,
        historialFechaFinActivador
    );

    resultadoHistorialActivador.innerHTML = "";
}

// ==========================================
// CARGAR FILTROS DEL JEFE
// ==========================================


function prepararHistorialJefe() {
    if (!catalogos.usuarios) return;

    filtrosHistorialJefe.classList.remove("oculto");
    filtrosHistorialActivador.classList.add("oculto");

    // Obtener únicamente los usuarios que tienen rol de jefe
    const jefes = catalogos.usuarios.filter(item =>
        String(item.ROL || "").trim().toUpperCase() ===
        "JEFE DE ACTIVACIONES" &&
        String(item.ACTIVADOR || "").trim() !== "" &&
        String(item.CEDI || "").trim() !== ""
    );

    // Preparar selector de jefes
    selectorJefe.innerHTML =
        '<option value="">Selecciona tu nombre</option>';

    jefes.forEach(jefe => {
        const opcion = document.createElement("option");
        opcion.value = String(jefe.ACTIVADOR).trim();
        opcion.textContent =
            `${String(jefe.ACTIVADOR).trim()} — ${String(jefe.CEDI).trim()}`;

        selectorJefe.appendChild(opcion);
    });

    // Limpiar filtros y resultados
    cediJefeActual = "";
    historialTecnico.value = "";
    resultadoHistorial.innerHTML = "";

    establecerFechasHistorial(
        historialFechaInicio,
        historialFechaFin
    );

    // Cargar modelos disponibles para el filtro del jefe
listaModelosHistorialJefe.innerHTML = "";

const modelosHistorial = [
    ...new Set(
        (catalogos.modelos || [])
            .map(item => String(item.MODELO || "").trim())
            .filter(Boolean)
    )
].sort((a, b) => a.localeCompare(b, "es"));

modelosHistorial.forEach(nombreModelo => {
    const opcion = document.createElement("option");
    opcion.value = nombreModelo;
    listaModelosHistorialJefe.appendChild(opcion);
});

historialModeloJefe.value = "";
}



// ==========================================
// ESTABLECER FECHAS DEL MES ACTUAL
// ==========================================

function establecerFechasHistorial(inputInicio, inputFin) {
    const hoy = new Date();

    const primerDia = new Date(
        hoy.getFullYear(),
        hoy.getMonth(),
        1
    );

    const ultimoDia = new Date(
        hoy.getFullYear(),
        hoy.getMonth() + 1,
        0
    );

    function formatoFechaHistorial(fecha) {
        const yyyy = fecha.getFullYear();
        const mm = String(fecha.getMonth() + 1).padStart(2, "0");
        const dd = String(fecha.getDate()).padStart(2, "0");

        return `${yyyy}-${mm}-${dd}`;
    }

    inputInicio.value = formatoFechaHistorial(primerDia);
    inputFin.value = formatoFechaHistorial(ultimoDia);
}

// ==========================================
// CARGAR ACTIVADORES POR CEDI
// ==========================================

function cargarTecnicosHistorial() {
    if (!catalogos.usuarios) return;

    const cediSeleccionado = historialCediActivador.value;

    const tecnicos = catalogos.usuarios.filter(item =>
        item.CEDI === cediSeleccionado &&
        String(item.ROL || "").trim().toUpperCase() !==
            "JEFE DE ACTIVACIONES"
    );

    llenarSelect(
        historialTecnicoActivador,
        tecnicos,
        "ACTIVADOR",
        "ACTIVADOR"
    );

    historialTecnicoActivador.options[0].textContent =
        "Todos los activadores";
}



 // ==========================================
 // BUSCAR HISTORIAL DEL ACTIVADOR
 // ==========================================

async function buscarHistorialActivador() {
    await consultarHistorial(
        historialCediActivador.value,
        historialTecnicoActivador.value,
        historialFechaInicioActivador.value,
        historialFechaFinActivador.value,
        resultadoHistorialActivador,
        false
    );
}

// ==========================================
// BUSCAR HISTORIAL DEL JEFE
// ==========================================


async function buscarHistorial() {
    if (!cediJefeActual) {
        resultadoHistorial.innerHTML =
            "<p>No se encontró el CEDI asignado al jefe.</p>";
        return;
    }

    await consultarHistorial(
        cediJefeActual,
        historialTecnico.value.trim(),
        historialFechaInicio.value,
        historialFechaFin.value,
        resultadoHistorial,
        true,
        historialModeloJefe.value.trim()
    );
}



function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caracter => {
        const caracteres = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return caracteres[caracter];
    });
}


// ================================
// CONSULTAR Y MOSTRAR HISTORIAL
// ================================

async function consultarHistorial(
    cediValor,
    tecnicoValor,
    fechaInicioValor,
    fechaFinValor,
    contenedor,
    mostrarEstado,
    modeloValor = ""
) {
    if (!cediValor) {
        contenedor.innerHTML = "<p>Selecciona un CEDI.</p>";
        return;
    }

    if (!fechaInicioValor || !fechaFinValor) {
        contenedor.innerHTML =
            "<p>Selecciona la fecha inicial y la fecha final.</p>";
        return;
    }

    if (fechaInicioValor > fechaFinValor) {
        contenedor.innerHTML =
            "<p>La fecha inicial no puede ser mayor que la fecha final.</p>";
        return;
    }

    contenedor.innerHTML = "<p>Buscando historial...</p>";

    try {
        const url =
            `${URL_SCRIPT}?action=historial` +
            `&cedi=${encodeURIComponent(cediValor)}` +
            `&activador=${encodeURIComponent(tecnicoValor)}` +
            `&fechaInicio=${encodeURIComponent(fechaInicioValor)}` +
            `&fechaFin=${encodeURIComponent(fechaFinValor)}` +
            `&modelo=${encodeURIComponent(mostrarEstado ? modeloValor : "")}`;

        const respuesta = await fetch(url, { cache: "no-store" });

        if (!respuesta.ok) {
            throw new Error(`Error HTTP ${respuesta.status}`);
        }

        const data = await respuesta.json();

        if (!data.ok) {
            contenedor.innerHTML =
                `<p>${escaparHTML(
                    data.mensaje || "No se pudo consultar el historial."
                )}</p>`;
            return;
        }

        if (!data.registros || data.registros.length === 0) {
            contenedor.innerHTML = `
                <div class="total-historial">Total activaciones: 0</div>
            `;
            return;
        }

        const opcionesEstado = [
            "Express",
            "Mayor",
            "Por ticket",
            "Ticket informativo",
            "Finalizado"
        ];

        const filas = data.registros.map(item => {
            let celdaEstado = "";

            if (mostrarEstado) {
                const opciones = opcionesEstado.map(estado => `
                    <option value="${escaparHTML(estado)}"
                        ${item.estado === estado ? "selected" : ""}>
                        ${escaparHTML(estado)}
                    </option>
                `).join("");

                celdaEstado = `
                    <td>
                        <select
                            class="estado-historial"
                            data-cedi="${escaparHTML(cediValor)}"
                            data-hoja="${escaparHTML(item.hoja || "")}"
                            data-fila="${escaparHTML(item.fila || "")}"
                            data-serie="${escaparHTML(item.serie || "")}"
                            data-estado-anterior="${escaparHTML(item.estado || "")}"
                            aria-label="Estado de la activación">
                            <option value="">Seleccionar estado</option>
                            ${opciones}
                        </select>
                    </td>
                `;
            }

            return `
                <tr>
                    <td>${escaparHTML(item.fecha || "")}</td>
                    <td>${escaparHTML(item.modelo || "")}</td>
                    <td>${escaparHTML(item.serie || "")}</td>
                    ${celdaEstado}
                </tr>
            `;
        }).join("");

        contenedor.innerHTML = `
            <div class="tabla-historial">
                <table>
                    <thead>
                        <tr>
                            <th>FECHA</th>
                            <th>MODELO</th>
                            <th>NÚMERO DE SERIE</th>
                            ${mostrarEstado ? "<th>ESTADO</th>" : ""}
                        </tr>
                    </thead>
                    <tbody>${filas}</tbody>
                </table>
            </div>
            <div class="total-historial">
                Total activaciones: ${escaparHTML(data.total ?? 0)}
            </div>
        `;

        if (mostrarEstado) {
            contenedor.querySelectorAll(".estado-historial")
                .forEach(select => {
                    select.addEventListener("change", guardarEstadoActivacion);
                });
        }

    } catch (error) {
        console.error("Error al consultar historial:", error);

        contenedor.innerHTML =
            "<p>Error al consultar historial. Revisa la consola para más detalles.</p>";
    }
}



// ==========================================
// GUARDAR ESTADO EN LA COLUMNA J
// ==========================================


async function guardarEstadoActivacion(evento) {
    const select = evento.target;
    const estado = select.value;
    const estadoAnterior = select.dataset.estadoAnterior || "";

    if (!estado || estado === estadoAnterior) return;

    if (!select.dataset.hoja || !select.dataset.fila) {
        alert("Faltan los datos de la fila. Verifica Code.gs.");
        select.value = estadoAnterior;
        return;
    }

    const estadosReparacion = [
        "Express",
        "Mayor",
        "Por ticket",
        "Ticket informativo"
    ];

        // Confirmar antes de enviar a Reparaciones.
    if (estadosReparacion.includes(estado)) {
        const mensaje =
            `¿Deseas enviar esta motocicleta a Reparaciones ` +
            `con el estado "${estado}"?`;

        if (!confirm(mensaje)) {
            select.value = estadoAnterior;
            return;
        }
    }

    select.disabled = true;

    try {
        const parametros = new URLSearchParams({
            action: "actualizarEstado",
            cedi: select.dataset.cedi,
            hoja: select.dataset.hoja,
            fila: select.dataset.fila,
            serie: select.dataset.serie,
            estado: estado
        });

        const respuesta = await fetch(URL_SCRIPT, {
            method: "POST",
            headers: {
                "Content-Type":
                    "application/x-www-form-urlencoded;charset=UTF-8"
            },
            body: parametros.toString(),
            cache: "no-store"
        });

        const data = await respuesta.json();

        if (!data.ok) {
            throw new Error(
                data.mensaje || "No se pudo guardar el estado."
            );
        }

        // Solo actualizar el estado anterior después del éxito.
        select.dataset.estadoAnterior = estado;

        console.log("Estado actualizado:", data.mensaje);

        if (data.reparacion && data.reparacion.mensaje) {
            console.log(
                "Sincronización con Reparaciones:",
                data.reparacion.mensaje
            );
        }

    } catch (error) {
        console.error("Error al guardar estado:", error);

        // Evitar que la interfaz muestre un cambio fallido.
        select.value = estadoAnterior;

        alert(
            "No se pudo guardar el estado ni completar la operación. " +
            "Verifica la conexión e intenta nuevamente.\n\n" +
            error.message
        );

    } finally {
        select.disabled = false;
    }
}
