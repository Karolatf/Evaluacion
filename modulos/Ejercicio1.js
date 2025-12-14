//Ejercicio 1: Sistema de Validación y Procesamiento de Solicitudes

// FUNCIÓN PARA VALIDAR DATOS
//Aqui hare la funcion que se encargara de validar una solicitud
//Uso una funcion normal porque el proposito es claro y reutilizable
function validarDatos(solicitud) {
    if (typeof solicitud.id !== "number") {             //El typeof es para verificar el tipo de dato, y evitar errores de datos mal ingresados
        throw new Error("El ID debe ser un numero");    //El throw new Error lanza una excepcion que uno indique
    }
    
    if (typeof solicitud.nombre !== "string") {
        throw new Error("El nombre debe ser texto");
    }

    if (typeof solicitud.tipo !== "string") {
        throw new Error("El tipo debe ser texto");
    }

    //Aqui valido que la prioridad este en el rango correcto
    if (
        typeof solicitud.prioridad !== "number" || solicitud.prioridad < 1 || solicitud.prioridad > 5
    ) {
        throw new Error("La prioridad debe estar entre 1 y 5");
    }

    if (typeof solicitud.estadoInicial !== "boolean") {                   //Un tipo de dato que almacena un valor de verdad (True/False)
        throw new Error("El estado inicial debe ser booleano"); 
    }

    //Array.isArray se usa porque typeof no distingue arreglos correctamente
    if (!Array.isArray(solicitud.requisitos)) {
        throw new Error("Los requisitos deben ser un arreglo");
    }
    
    //Valido que cada requisito sea booleano
    for (let i = 0; i < solicitud.requisitos.length; i++) {
        if (typeof solicitud.requisitos[i] !== "boolean") {
            throw new Error("Todos los requisitos deben ser booleanos");
        }
    }
}

// FUNCIÓN CON CALLBACK

//Esta función usa un callback para evaluar los requisitos
//El callback permite decidir qué hacer una vez finalizado el análisis
function evaluarRequisitos(requisitos, callback) {
    //Use un ciclo for porque permite control total del recorrido
    for (let i = 0; i < requisitos.length; i++) {
        if (requisitos[i] !== true) {
            //Si algún requisito es falso, se informa mediante el callback
            return callback(false);
        }
    }

    //Si todos los requisitos son true, se aprueba
    callback(true);
}


// UNA FUNCIÓN QUE RETORNA UNA PROMESA

//Esta función retorna una promesa para simular un proceso asincrónico
//En un sistema real, aquí podría haber una consulta a una base de datos
function procesarSolicitudAsync(solicitud) {
    return new Promise((resolve, reject) => {
        //setTimeout simula un retraso como si fuera un proceso externo
        setTimeout(() => {
            //Aqui evalúo si la solicitud tiene prioridad alta
            if (solicitud.prioridad >= 3) {
                resolve(`Solicitud ${solicitud.id} aprobada y procesada correctamente`);
            } else {
                reject(`Solicitud ${solicitud.id} tiene prioridad baja y fue rechazada`);
            }
        }, 1000);
    });
}

// FUNCIÓN PRINCIPAL CON ASYNC/AWAIT

//async permite usar await y manejar asincronía de forma correcta
export async function ejecutarEjercicio1(solicitudes) {
    console.log(" ");
    console.log("EJERCICIO 1: VALIDACION DE SOLICITUDES");
    console.log(" ");

    //Estas variables se usan para contar los resultados
    let aprobadas = 0;
    let rechazadas = 0;
    let invalidas = 0;

    //Recorro el arreglo de solicitudes una por una
    for (const solicitud of solicitudes) {
        try {
            console.log(" ");
            console.log(` Analizando solicitud ID: ${solicitud.id} `);

            //Primero se validan los datos
            validarDatos(solicitud);
            console.log(" ");
            console.log(" Datos validados correctamente");

            //Luego se evalúan los requisitos usando callback
            //Esta función espera el resultado del callback antes de continuar
            const cumpleRequisitos = await new Promise((resolve) => {
                evaluarRequisitos(solicitud.requisitos, (resultado) => {
                    resolve(resultado);
                });
            });

            if (!cumpleRequisitos) {
                console.log(" ");
                console.log(`Solicitud ${solicitud.id} RECHAZADA: requisitos incompletos`);
                rechazadas++;
                continue;  //Continua con la siguiente solicitud
            }
            console.log(" ");
            console.log("Requisitos completos");

            //await espera el resultado de la promesa sin bloquear el programa
            try {
                const respuesta = await procesarSolicitudAsync(solicitud);
                console.log(`${respuesta}`);
                aprobadas++;
            } catch (errorPrioridad) {
                console.log(`${errorPrioridad}`);
                rechazadas++;
            }

        } catch (error) {
            //try/catch captura cualquier error lanzado con throw
            //El programa continúa con la siguiente solicitud
            console.log(`ERROR en solicitud ${solicitud.id}: ${error.message}`);
            invalidas++;
        }
    }

    //Aqui muestro el resumen final
    console.log(" ");
    console.log("RESUMEN FINAL");
    console.log(" ");
    console.log(`Total de solicitudes: ${solicitudes.length}`);
    console.log(`Aprobadas: ${aprobadas}`);
    console.log(`Rechazadas: ${rechazadas}`);
    console.log(`Inválidas: ${invalidas}`);
    console.log(" ");
}