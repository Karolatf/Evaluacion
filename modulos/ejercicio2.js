// EJERCICIO 2: Sistema de Procesos y Validación de Operaciones

// FUNCIÓN PARA VALIDAR LOS DATOS

function validarSolicitud(solicitud) {                  //Recibe una solicitud

    if (typeof solicitud.id !== "number") {             //Verifica que los datos tengan el tipo correcto / El typeof verifica el tipo de dato exacto
        throw new Error("El id no es un número");       //Si algo está mal, lanza un error
    }

    if (typeof solicitud.tipoOperacion !== "string") {
        throw new Error("El tipo de operación no es texto");
    }

    if (typeof solicitud.valor !== "number") {
        throw new Error("El valor no es numérico");
    }

    if (typeof solicitud.prioridad !== "number") {
        throw new Error("La prioridad no es numérica");
    }

    //Si todo está bien, retorna true
    return true;
}


// FUNCIÓN CON CALLBACK
function validarEstado(solicitud, callback) {                   //Verifica si la solicitud está activa / Usa callback para continuar el flujo   
    //El callback recibe dos parámetros: error y resultado
    if (solicitud.estado === true) {
        //null significa que no hay error
        callback(null, true);
    } else {
        //Si hay error, se pasa como primer parámetro
        callback("La solicitud está inactiva", null);
    }
}


// FUNCIÓN QUE RETORNA UNA PROMESA

//Simula un proceso asincrónico
function procesarOperacionAsync(solicitud) {
    return new Promise((resolve, reject) => {
        
        setTimeout(() => {                      //setTimeout simula un retraso de 1 segundo
        
            if (solicitud.valor > 0) {          //Aquí valido que el valor sea positivo
                resolve(`Operación ${solicitud.tipoOperacion} procesada correctamente`);
            } else {
                reject("El valor de la operación es inválido (debe ser mayor a 0)");
            }
        }, 1000);
    });
}


// FUNCIÓN PRINCIPAL CON ASYNC/AWAIT

//Esta función coordina todo el proceso de validación y procesamiento
async function procesarSolicitudes(listaSolicitudes) {
    console.log(" ");
    console.log("EJERCICIO 2: VALIDACION DE OPERACIONES");
    console.log(" ");

    //Variables para contar los resultados
    let aprobadas = 0;
    let rechazadas = 0;
    let invalidas = 0;

    //Ciclo para recorrer las solicitudes una por una
    for (let solicitud of listaSolicitudes) {
        console.log(` Procesando solicitud ID: ${solicitud.id}`);

        try {
            //Primero validación de datos
            validarSolicitud(solicitud);
            console.log(" ");
            console.log("Datos validados correctamente");

            //Ahora validación usando callback
            //Convierto el callback en promesa para poder usar await
            const estadoValido = await new Promise((resolve, reject) => {
                validarEstado(solicitud, (error, resultado) => {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(resultado);
                    }
                });
            });
            console.log(" ");
            console.log("Estado de solicitud validado");

            //Proceso asincrónico con promesa
            try {
                const respuesta = await procesarOperacionAsync(solicitud);
                console.log(`${respuesta}`);
                console.log("Solicitud APROBADA");
                aprobadas++;
            } catch (errorAsync) {
                //Este catch captura errores de la promesa
                console.log(`Solicitud RECHAZADA: ${errorAsync}`);
                rechazadas++;
            }

        } catch (error) {
            //Este catch captura errores de validación de datos y estado
            console.log(`Solicitud INVÁLIDA: ${error.message || error}`);
            invalidas++;
        }
    }

    //Resumen final que se muestra en consola
    console.log(" ");
    console.log("RESUMEN FINAL");
    console.log(" ");
    console.log(`Total de solicitudes: ${listaSolicitudes.length}`);
    console.log(`Aprobadas: ${aprobadas}`);
    console.log(`Rechazadas: ${rechazadas}`);
    console.log(`Inválidas: ${invalidas}`);
    console.log(" ");
}


// EXPORTAR LA FUNCIÓN PRINCIPAL

// exporta para que pueda ser usada desde app.js
export async function ejecutarEjercicio2(solicitudes) {
    await procesarSolicitudes(solicitudes);
}