// EJERCICIO 3: Sistema de Gestión y Validación de Solicitudes de Acceso

// FUNCIÓN PARA VALIDAR LOS DATOS DE ENTRADA

function validarDatosSolicitud(solicitud) {
    //Verifico que el id sea un número
    if (typeof solicitud.id !== "number") {
        throw new Error("El ID debe ser un número");
    }

    //Verifico que el nombre sea un string
    if (typeof solicitud.nombre !== "string") {
        throw new Error("El nombre debe ser texto");
    }

    //Verifico que la edad sea un número válido
    if (typeof solicitud.edad !== "number" || solicitud.edad < 18 || solicitud.edad > 100) {
        throw new Error("La edad debe ser un número válido entre 18 y 100");
    }

    //Verifico que el rol sea un string
    if (typeof solicitud.rol !== "string") {
        throw new Error("El rol debe ser texto");
    }

    //Verifico que los permisos sean un arreglo
    if (!Array.isArray(solicitud.permisos)) {
        throw new Error("Los permisos deben ser un arreglo");
    }

    //Verifico que el arreglo de permisos no esté vacío
    if (solicitud.permisos.length === 0) {
        throw new Error("Debe solicitar al menos un permiso");
    }

    //Verifico que el estado sea un string
    if (typeof solicitud.estado !== "string") {
        throw new Error("El estado debe ser texto");
    }

    //Verifico que aceptoCondiciones sea un booleano
    if (typeof solicitud.aceptoCondiciones !== "boolean") {
        throw new Error("El campo aceptoCondiciones debe ser booleano");
    }

    return true;
}


// FUNCIÓN CON CALLBACK PARA VALIDAR REGLAS BÁSICAS

function validarReglasBasicas(solicitud, callback) {
    //Verifico si el usuario aceptó las condiciones
    if (!solicitud.aceptoCondiciones) {
        return callback("El usuario no aceptó las condiciones del sistema", null);
    }

    //Verifico si la edad es mayor o igual a 18
    if (solicitud.edad < 18) {
        return callback("El solicitante debe ser mayor de edad", null);
    }

    //Verifico la relación entre rol y permisos
    //Un usuario básico no puede solicitar permisos administrativos
    if (solicitud.rol === "usuario" && solicitud.permisos.includes("administrar")) {
        return callback("El rol de usuario no puede solicitar permisos administrativos", null);
    }

    //Si todo está correcto retorno mediante el callback
    callback(null, true);
}


// FUNCIÓN QUE RETORNA UNA PROMESA PARA SIMULAR VALIDACIÓN EXTERNA

function validacionExternaAsync(solicitud) {
    return new Promise((resolve, reject) => {
        //setTimeout simula un proceso externo de validación
        setTimeout(() => {
            //Simulo una validación que puede fallar aleatoriamente
            //En un sistema real esto sería una consulta a una API externa
            const validacionExitosa = Math.random() > 0.3;

            if (validacionExitosa) {
                resolve(`Validación externa aprobada para ${solicitud.nombre}`);
            } else {
                reject(`Validación externa rechazada para ${solicitud.nombre}`);
            }
        }, 1500);
    });
}


// FUNCIÓN PRINCIPAL CON ASYNC/AWAIT

async function procesarSolicitudesAcceso(listaSolicitudes) {
    console.log(" ");
    console.log("EJERCICIO 3: VALIDACION DE SOLICITUDES DE ACCESO");
    console.log(" ");

    //Variables para contar resultados
    let aprobadas = 0;
    let rechazadas = 0;
    let invalidas = 0;
    let enRevision = 0;

    //Ciclo para recorrer cada solicitud
    for (let solicitud of listaSolicitudes) {
        console.log(` Procesando solicitud ID: ${solicitud.id} - ${solicitud.nombre}`);

        try {
            //Paso 1: Validación de datos de entrada
            validarDatosSolicitud(solicitud);
            console.log(" ");
            console.log("Datos validados correctamente");

            //Paso 2: Validación de reglas básicas usando callback
            //Convierto el callback en promesa para usar await
            const reglasValidas = await new Promise((resolve, reject) => {
                validarReglasBasicas(solicitud, (error, resultado) => {
                    if (error) {
                        reject(error);
                    } else {
                        resolve(resultado);
                    }
                });
            });
            console.log(" ");
            console.log("Reglas básicas validadas");

            //Paso 3: Validación externa asincrónica
            try {
                const respuestaExterna = await validacionExternaAsync(solicitud);
                console.log(`${respuestaExterna}`);
                console.log("Solicitud APROBADA");
                console.log(`Motivo: Todos los requisitos cumplidos para ${solicitud.rol}`);
                aprobadas++;
            } catch (errorExterno) {
                //Si la validación externa falla, la solicitud queda en revisión
                console.log(`${errorExterno}`);
                console.log("Solicitud EN REVISION");
                console.log("Motivo: Requiere validación manual adicional");
                enRevision++;
            }

        } catch (error) {
            //Este catch captura errores de validación de datos y reglas básicas
            //Si el error es de tipo string es de las reglas básicas
            if (typeof error === "string") {
                console.log(`Solicitud RECHAZADA: ${error}`);
                rechazadas++;
            } else {
                //Si es un objeto Error es de validación de datos
                console.log(`Solicitud INVALIDA: ${error.message}`);
                invalidas++;
            }
        }
        console.log(" ");
    }

    //Resumen final
    console.log("RESUMEN FINAL");
    console.log(" ");
    console.log(`Total de solicitudes: ${listaSolicitudes.length}`);
    console.log(`Aprobadas: ${aprobadas}`);
    console.log(`Rechazadas: ${rechazadas}`);
    console.log(`En Revisión: ${enRevision}`);
    console.log(`Inválidas: ${invalidas}`);
    console.log(" ");
}


// EXPORTAR LA FUNCIÓN PRINCIPAL

export async function ejecutarEjercicio3(solicitudes) {
    await procesarSolicitudesAcceso(solicitudes);
}