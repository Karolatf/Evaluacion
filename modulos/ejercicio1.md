# Ejercicio 1 – Sistema de Validación y Procesamiento de Solicitudes

## 1. ¿Qué hace el programa?

Este programa recibe solicitudes de personas y las valida para ver si se pueden aprobar o no.

El programa revisa los datos, evalúa si cumplen requisitos y decide si la solicitud:
-  Se aprueba
-  Se rechaza
-  Es inválida (tiene datos malos)

---

## 2. Datos de entrada

El programa recibe un **arreglo de objetos**. Cada objeto es una solicitud con:

- **id** (número) → Identifica la solicitud
- **nombre** (texto) → Nombre de persona
- **tipo** (texto) → Tipo de solicitud
- **prioridad** (número del 1 al 5) → Qué tan importante es
- **estadoInicial** (true o false) → Si está activa
- **requisitos** (arreglo de true/false) → Lista de requisitos cumplidos

### Ejemplo:
```javascript
{
    id: 1,
    nombre: "Karol",
    tipo: "Certificarse",
    prioridad: 3,
    estadoInicial: true,
    requisitos: [true, true, true]
}
```

---

## 3. ¿Cómo funciona? (Proceso)

### Paso 1: Validar datos
- Verifico que el `id` sea número
- Verifico que el `nombre` sea texto
- Verifico que la `prioridad` esté entre 1 y 5
- Si algo está mal se lanza un error

**¿Por qué?** Porque si los datos están mal, el programa puede hacer cosas incorrectas.

### Paso 2: Evaluar requisitos (CALLBACK)
- Uso un **callback** para revisar el arreglo de requisitos
- Recorro el arreglo con un `for`
- Si todos son `true` continúo
- Si alguno es `false` rechazo la solicitud

**¿Qué es un callback?** Es una función que se pasa como parámetro a otra función para ejecutarse después.

### Paso 3: Procesar solicitud (PROMESA)
- Uso una **promesa** para simular un proceso asincrónico
- Verifico si la prioridad es mayor o igual a 3
- Si sí, resuelvo la promesa (apruebo)
- Si no, rechazo la promesa

**¿Qué es una promesa?** Es algo que puede salir bien (resolve) o mal (reject) en el futuro.

### Paso 4: Coordinar todo (ASYNC/AWAIT)
- La función principal usa **async/await**
- `await` espera a que termine cada proceso antes de continuar
- Uso **try/catch** para capturar errores
- Si hay error lo muestro pero el programa continúa

---

## 4. Variables que uso

- **aprobadas**  Cuenta cuántas solicitudes se aprobaron
- **rechazadas**  Cuenta cuántas se rechazaron
- **invalidas**  Cuenta cuántas tenían datos malos

**¿Por qué const?** Porque estas variables no cambian su referencia, aunque su valor interno sí cambie.

---

## 5. Funciones que creé

### `validarDatos(solicitud)`
- **Qué hace:** Verifica que los tipos de datos sean correctos
- **Qué recibe:** Un objeto (solicitud)
- **Qué retorna:** Nada, pero lanza error si algo está mal
- **Por qué existe:** Para evitar procesar datos incorrectos

### `evaluarRequisitos(requisitos, callback)`
- **Qué hace:** Revisa si todos los requisitos son true
- **Qué recibe:** Un arreglo y un callback
- **Qué retorna:** Ejecuta el callback con true o false
- **Por qué existe:** Para separar la lógica de evaluación (cumple con usar callback)

### `procesarSolicitudAsync(solicitud)`
- **Qué hace:** Simula un proceso externo
- **Qué recibe:** Un objeto (solicitud)
- **Qué retorna:** Una promesa
- **Por qué existe:** Para demostrar asincronía (cumple con usar promesa)

### `ejecutarEjercicio1(solicitudes)`
- **Qué hace:** Coordina todo el proceso
- **Qué recibe:** Un arreglo de solicitudes
- **Qué retorna:** Nada, pero muestra resultados en consola
- **Por qué existe:** Es la función principal que organiza todo (cumple con usar async/await)

---

## 6. Manejo de errores

Uso **try/catch** para capturar errores:

```javascript
try {
    validarDatos(solicitud);  // Si falla, salta al catch
} catch (error) {
    console.log(error.message);  // Muestro el error
    invalidas++;  // Cuento como inválida
}
```

**¿Por qué es importante?** Porque si no uso try/catch, el programa se bloquea cuando hay un error.

### Tipos de errores que capturo:
- Datos con tipo incorrecto (texto donde debe ir número)
- Prioridad fuera de rango
- Requisitos incompletos
- Problemas en la validación asincrónica

---

## 7. Salida del programa

El programa muestra en la terminal:

```
--- Analizando solicitud ID: 1 ---
 Datos validados correctamente
 Requisitos completos
 Solicitud 1 aprobada y procesada correctamente
```

Si hay error:
```
ERROR en solicitud 3: El nombre debe ser texto
```

Al final muestra un resumen:
```
RESUMEN FINAL

Total de solicitudes: 4
Aprobadas: 2
Rechazadas: 1
Inválidas: 1

```

---

## 8. ¿Por qué usé cada cosa?

- **Callback:** Para cumplir con el requisito y demostrar que puedo pasar funciones como parámetros
- **Promesa:** Para simular procesos asincrónicos como consultas a bases de datos
- **Async/Await:** Para hacer el código más legible y fácil de entender
- **Try/Catch:** Para que el programa no se bloquee
- **Ciclos for:** Para recorrer arreglos con control total
- **Condicionales if:** Para tomar decisiones según los datos

---

### Riesgos si los datos son incorrectos

Si los datos ingresados no cumplen con el tipo esperado:
- El programa podría tomar decisiones incorrectas.
- Podrían producirse errores de lógica.
- Se garantiza que estos errores no bloquean el sistema gracias al uso de try/catch.


## 9. Conclusión

Este programa valida solicitudes de forma segura:
- No se bloquea ante errores
- Muestra mensajes claros
- Usa callbacks, promesas y async/await
- Maneja errores correctamente
- Da un resumen final