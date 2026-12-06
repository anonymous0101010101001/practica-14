const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function preguntar(texto) {
    return new Promise((resolve) => {
        rl.question(texto, resolve);
    });
}

// Matriz inicial de ocupacion
const ocupacion = [
    [1, 0, 1, 1],
    [0, 1, 0, 1],
    [1, 1, 0, 0]
];

// Funcion para mostrar la matriz y el resumen
function mostrarOcupacion() {
    let totalGeneral = 0;

    console.log("\n--- REGISTRO DE OCUPACION ---");

    for (let fila = 0; fila < ocupacion.length; fila++) {
        let subtotal = 0;

        console.log(`\nSala ${fila + 1}:`);

        for (let columna = 0; columna < ocupacion[fila].length; columna++) {

            if (ocupacion[fila][columna] === 1) {
                console.log(`Franja ${columna + 1}: Ocupada`);
                subtotal++;
                totalGeneral++;
            } else {
                console.log(`Franja ${columna + 1}: Disponible`);
            }
        }

        console.log(`Total ocupado en sala ${fila + 1}: ${subtotal}`);
    }

    console.log("\nTotal general de franjas ocupadas: " + totalGeneral);
}

// Funcion para actualizar la ocupacion
async function actualizarOcupacion() {
    console.log("\n--- ACTUALIZAR OCUPACION ---");

    let salaTexto = await preguntar("Ingrese el numero de sala (1-3): ");
    let sala = Number(salaTexto);

    if (!Number.isInteger(sala) || sala < 1 || sala > 3) {
        console.log("Error: El numero de sala debe estar entre 1 y 3.");
        return;
    }

    let franjaTexto = await preguntar("Ingrese la franja horaria (1-4): ");
    let franja = Number(franjaTexto);

    if (!Number.isInteger(franja) || franja < 1 || franja > 4) {
        console.log("Error: La franja horaria debe estar entre 1 y 4.");
        return;
    }

    let estadoTexto = await preguntar("Ingrese el nuevo estado (1 = Ocupada, 0 = Disponible): ");
    let estado = Number(estadoTexto);

    if (!Number.isInteger(estado) || (estado !== 1 && estado !== 0)) {
        console.log("Error: El estado solamente puede ser 1 o 0.");
        return;
    }

    ocupacion[sala - 1][franja - 1] = estado;

    console.log("Registro actualizado correctamente.");
}

// Menu principal
async function menuPrincipal() {
    let opcion;

    do {
        console.log("\n===== SISTEMA DE OCUPACION DE SALAS =====");
        console.log("1. Mostrar matriz y resumen de ocupacion");
        console.log("2. Actualizar ocupacion de una sala");
        console.log("3. Salir");

        opcion = (await preguntar("Seleccione una opcion: ")).trim();

        switch (opcion) {
            case "1":
                mostrarOcupacion();
                break;

            case "2":
                await actualizarOcupacion();
                break;

            case "3":
                console.log("Saliendo del programa...");
                rl.close();
                break;

            default:
                console.log("Error: Opcion invalida. Intente nuevamente.");
                break;
        }

    } while (opcion !== "3");
}

menuPrincipal();
