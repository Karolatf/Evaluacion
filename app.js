//Primero importo la libreria para leer los datos desde la consola
import PromptSync from "prompt-sync";
const prompt = PromptSync();  //Crea la funcion/inicializa para leer desde consola

//Aqui se importan las funciones que se encuentran en cada ejercicio en la carpeta de modulos
import { ejecutarEjercicio1 } from "./modulos/Ejercicio1.js";
import { ejecutarEjercicio2 } from "./modulos/ejercicio2.js";
import { ejecutarEjercicio3 } from "./modulos/ejercicio3.js";

//Este es un Menu basico para que el usuario pueda elegir que ejercicio ejecutar
function mostrarMenu() {
    console.log(" ");
    console.log("Menu Principal");
    console.log(" ");  //Esto es para generar espacios entre lineas, ya que al hacerlo con "/n" funciona pero con cada letra escrita pega un salto de linea
    console.log("Elija una opcion:");
    console.log(" ");
    console.log("1. Sistemas de validacion y Procesamiento de solicitudes.");
    console.log("2. Sistema de Procesos y Validacion de Operaciones");
    console.log("3. Sistema de Gestion y Validacion de Solicitudes de Acceso");
    console.log("4. Cerrar Menu");
    console.log(" ");
    
    const opcion = prompt("Seleccione una opcion: ");  //Prompt es para pedirle datos al usuario
    return opcion;  //Return para devolver el resultado 
}

//Aqui voy a ejecutar el menu para que funcione, ya que lo anterior son solo como los datos de entrada
let cerrarMenu = false;

while (!cerrarMenu) {   //El bucle while es el motor principal que mantiene la aplicación ejecutándose. / Y tambien While es un ciclo, este Repite continuamente HASTA que algo pase  
    console.clear();    //Esto para que se limpie la consola de lo anterior
    
    const opcion = mostrarMenu();   //Uso const como variable "Lugar que guarda datos" ya que esta se usa cuando el valor NO debe cambiar
    
    switch (opcion) {               //Switch es tipo un ciclo, para cuando hay muchas opciones posibles esto lo que hace es comparar enttre casos 
        case "1":
            // LOS DATOS DE ENTRADA EJERCICIO 1
            //Se define un arreglo de objetos
            //Use const porque el arreglo como referencia no cambia, aunque sus valores internos puedan analizarse
            const solicitudes1 = [
                {
                    id: 1,
                    nombre: "Karol",
                    tipo: "Certificarse",
                    prioridad: 3,
                    estadoInicial: true,
                    requisitos: [true, true, true]
                },
                {
                    id: 2,
                    nombre: "Lucia",
                    tipo: "Constancia",
                    prioridad: 5,
                    estadoInicial: true,
                    requisitos: [true, false]
                },
                {
                    id: 3,
                    nombre: 123,  //Aqui pongo un dato incorrecto para provocar error
                    tipo: "Registro",
                    prioridad: 2,
                    estadoInicial: true,
                    requisitos: [true, true]
                },
                {
                    id: 4,
                    nombre: "Sara",
                    tipo: "Certificacion",
                    prioridad: 8,  //Prioridad fuera de rango para generar error
                    estadoInicial: true,
                    requisitos: [true, true, true]
                }
            ];
            
            console.clear(); //Para limpiar
            await ejecutarEjercicio1(solicitudes1);
            prompt("Presione Enter para continuar...");
            break;
    
        case "2":
            //AQUI LO DATOS DE ENTRADA EJERCICIO 2
            //Arreglo de solicitudes con datos correctos e incorrectos para validar el programa
            const solicitudes2 = [
                {
                    id: 1,
                    tipoOperacion: "deposito",
                    valor: 500,
                    estado: true,
                    prioridad: 2
                },
                {
                    id: 2,
                    tipoOperacion: "retiro",
                    valor: -100,  //Valor negativo para generar error
                    estado: true,
                    prioridad: 1
                },
                {
                    id: 3,
                    tipoOperacion: "transferencia",
                    valor: 1000,
                    estado: false,  //Estado inactivo para generar rechazo
                    prioridad: 3
                },
                {
                    id: "cuatro",   //Error intencional en tipo de dato
                    tipoOperacion: "deposito",
                    valor: 300,
                    estado: true,
                    prioridad: 2
                },
                {
                    id: 5,
                    tipoOperacion: "retiro",
                    valor: 250,
                    estado: true,
                    prioridad: 1
                }
            ];
            
            console.clear();
            await ejecutarEjercicio2(solicitudes2);
            console.log(" ");
            prompt("Presione Enter para continuar...");
            console.log(" ");
            break;
        
        case "3":
            //AQUI LOS DATOS DE ENTRADA EJERCICIO 3
            //Arreglo de solicitudes de acceso con datos correctos e incorrectos
            const solicitudes3 = [
                {
                    id: 1,
                    nombre: "Carlos",
                    edad: 25,
                    rol: "usuario",
                    permisos: ["leer", "escribir"],
                    estado: "pendiente",
                    aceptoCondiciones: true
                },
                {
                    id: 2,
                    nombre: "María",
                    edad: 17,  //Edad menor a 18 para generar error
                    rol: "moderador",
                    permisos: ["leer", "escribir", "moderar"],
                    estado: "pendiente",
                    aceptoCondiciones: true
                },
                {
                    id: 3,
                    nombre: "Pedro",
                    edad: 30,
                    rol: "usuario",
                    permisos: ["leer", "administrar"],  //Permisos incompatibles con el rol
                    estado: "pendiente",
                    aceptoCondiciones: true
                },
                {
                    id: 4,
                    nombre: "Ana",
                    edad: 28,
                    rol: "administrador",
                    permisos: ["leer", "escribir", "administrar"],
                    estado: "pendiente",
                    aceptoCondiciones: false  //No aceptó condiciones
                },
                {
                    id: "cinco",  //Error intencional en tipo de dato
                    nombre: "Luis",
                    edad: 35,
                    rol: "moderador",
                    permisos: ["leer", "moderar"],
                    estado: "pendiente",
                    aceptoCondiciones: true
                },
                {
                    id: 6,
                    nombre: "Sofia",
                    edad: 22,
                    rol: "usuario",
                    permisos: ["leer"],
                    estado: "pendiente",
                    aceptoCondiciones: true
                }
            ];
            
            console.clear();
            await ejecutarEjercicio3(solicitudes3);
            console.log(" ");
            prompt("Presione Enter para continuar...");
            console.log(" ");
            break;

        case "4":
            cerrarMenu = true;  //Si el usuario selecciona la 4 opcion entonces esta variable lo acepta y se cierra el menu
            console.log(" ");
            console.log("Programa Finalizado");
            break;
            
        default:
            console.log("Opcion no valida. Por favor seleccione una opcion del 1 al 4.");
            console.log(" ");
            prompt("Presione Enter para continuar...");
            break;
    }
}