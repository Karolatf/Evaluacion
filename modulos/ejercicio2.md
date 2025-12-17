# Ejercicio 2 – Sistema de Procesos y Validación de Operaciones

## 1. ¿Qué hace el programa?

Este programa procesa operaciones como depósitos, retiros y transferencias.

Cada operación se valida para ver si:
-  Se aprueba y procesa
-  Se rechaza por alguna regla
-  Es inválida por datos incorrectos

---

## 2. Datos de entrada

El programa recibe un **arreglo de objetos**. Cada objeto es una operación con:

- **id** (número)  Identifica la operación
- **tipoOperacion** (texto)  Tipo de operación (deposito, retiro, transferencia)
- **valor** (número)  Cantidad de dinero
- **estado** (true o false)  Si está activa
- **prioridad** (número)  Nivel de importancia

### Ejemplo:
```javascript
{
    id: 1,
    tipoOperacion: "deposito",
    valor: 500,
    estado: true,
    prioridad: 2
}
```

---

## 3. ¿Cómo funciona? (Proceso)

### Paso 1: Validar datos
- Verifico que el `id` sea número
- Verifico que `tipoOperacion` sea texto
- Verifico que el `valor` sea número
- Verifico que la `prioridad` sea número
- Si algo está mal  lanzo un error

**¿Por qué?** Para evitar procesar datos incorrectos que causarían errores.

### Paso 2: Validar estado (CALLBACK)
- Uso un **callback** para verificar si la solicitud está activa
- Si `estado` es `true`  continúo
- Si `estado` es `false`  rechazo con mensaje

**¿Qué es un callback?** Es una función que recibe dos parámetros: error y resultado.

### Paso 3: Procesar operación (PROMESA)
- Uso una **promesa** para simular un proceso externo
- Verifico que el valor sea mayor a 0
- Si es mayor a 0  resuelvo (apruebo)
- Si es 0 o negativo  rechazo

**¿Qué es una promesa?** Es un objeto que representa el resultado de una operación que tomará tiempo.

### Paso 4: Coordinar todo (ASYNC/AWAIT)
- La función principal usa **async/await**
- `await` espera a que termine cada proceso
- Uso **try/catch** para capturar errores
- El programa nunca se bloquea

---

## 4. Variables que uso

- **aprobadas**  Cuenta operaciones aprobadas
- **rechazadas**  Cuenta operaciones rechazadas
- **invalidas**  Cuenta operaciones con datos incorrectos

**¿Por qué let?** Porque sus valores cambian durante la ejecución del programa.

---

## 5. Funciones que creé

### `validarSolicitud(solicitud)`
- **Qué hace:** Verifica tipos de datos
- **Qué recibe:** Un objeto (solicitud)
- **Qué retorna:** true si todo está bien, o lanza error
- **Por qué existe:** Para asegurar que los datos sean correctos antes de procesarlos

### `validarEstado(solicitud, callback)`
- **Qué hace:** Verifica si la solicitud está activa
- **Qué recibe:** Un objeto y un callback
- **Qué retorna:** Ejecuta el callback con error o resultado
- **Por qué existe:** Para cumplir con el requisito de usar callback

### `procesarOperacionAsync(solicitud)`
- **Qué hace:** Simula el procesamiento de la operación
- **Qué recibe:** Un objeto (solicitud)
- **Qué retorna:** Una promesa que resuelve o rechaza
- **Por qué existe:** Para cumplir con el requisito de usar promesa y simular asincronía

### `procesarSolicitudes(listaSolicitudes)`
- **Qué hace:** Coordina todo el flujo del programa
- **Qué recibe:** Un arreglo de solicitudes
- **Qué retorna:** Nada, pero muestra resultados
- **Por qué existe:** Es la función principal con async/await

### `ejecutarEjercicio2(solicitudes)`
- **Qué hace:** Llama a la función principal
- **Qué recibe:** Un arreglo de solicitudes
- **Por qué existe:** Para exportar y poder usarla desde app.js

---

## 6. Manejo de errores

Uso **try/catch** en dos niveles:

### Primer try/catch (validación de datos):
```javascript
try {
    validarSolicitud(solicitud);
} catch (error) {
    console.log("Solicitud INVÁLIDA:", error.message);
    invalidas++;
}
```

### Segundo try/catch (proceso asincrónico):
```javascript
try {
    const respuesta = await procesarOperacionAsync(solicitud);
    aprobadas++;
} catch (errorAsync) {
    console.log("Solicitud RECHAZADA:", errorAsync);
    rechazadas++;
}
```

**¿Por qué dos try/catch?** Para separar errores de datos incorrectos de errores de reglas de negocio.

### Tipos de errores que capturo:
- Tipo de dato incorrecto
- Solicitud inactiva
- Valor inválido (negativo o cero)

---

## 7. Salida del programa

El programa muestra en la terminal:

```
--- Procesando solicitud ID: 1 ---
Datos validados correctamente
Estado de solicitud validado
Operación deposito procesada correctamente
Solicitud APROBADA
```

Si hay error de datos:
```
Solicitud INVÁLIDA: El id no es un número
```

Si hay error de reglas:
```
 Solicitud RECHAZADA: El valor de la operación es inválido (debe ser mayor a 0)
```

Al final muestra un resumen:
```

RESUMEN FINAL

Total de solicitudes: 5
Aprobadas: 2
Rechazadas: 2
Inválidas: 1

```

---

## 8. ¿Por qué usé cada cosa?

- **Callback:** Para validar el estado y cumplir con el requisito
- **Promesa:** Para simular procesos externos como consultas a APIs
- **Async/Await:** Para escribir código asincrónico de forma clara
- **Try/Catch:** Para que el programa no se bloquee y maneje errores
- **Ciclo for:** Para recorrer todas las solicitudes
- **Condicionales if:** Para tomar decisiones según los datos

---

## 9. Diferencias con Ejercicio 1

- **Ejercicio 1:** Valida requisitos con un arreglo de booleanos
- **Ejercicio 2:** Valida operaciones con valores numéricos

- **Ejercicio 1:** Evalúa prioridad
- **Ejercicio 2:** Evalúa estado y valor

Ambos usan:
- Callbacks
- Promesas
- Async/Await
- Try/Catch
- Mensajes claros
- Resumen final

---

### Riesgos si los datos son incorrectos

Si los datos ingresados no cumplen con el tipo esperado:
- El programa podría tomar decisiones incorrectas.
- Podrían producirse errores de lógica.
- Se garantiza que estos errores no bloquean el sistema gracias al uso de try/catch.


## 10. Conclusión

Este programa procesa operaciones de forma segura:
- Valida datos antes de procesarlos
- No se bloquea ante errores
- Usa callbacks, promesas y async/await correctamente
- Separa errores de datos de errores de lógica
- Muestra mensajes claros
- Da un resumen final completo