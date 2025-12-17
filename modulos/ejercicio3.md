# Ejercicio 3 – Sistema de Gestión y Validación de Solicitudes de Acceso

## 1. ¿Qué hace el programa?

Este programa procesa solicitudes de acceso a un sistema interno.

Cada solicitud se valida para verificar si:
- ✓ Se aprueba
- ✗ Se rechaza por incumplir reglas
- ⚠ Queda en revisión por fallar validación externa
- ✗ Es inválida por datos incorrectos

---

## 2. Datos de entrada

El programa recibe un **arreglo de objetos**. Cada objeto es una solicitud con:

- **id** (número) → Identifica la solicitud
- **nombre** (texto) → Nombre del solicitante
- **edad** (número) → Edad del solicitante (debe ser entre 18 y 100)
- **rol** (texto) → Rol solicitado (usuario, moderador, administrador)
- **permisos** (arreglo de textos) → Lista de permisos solicitados
- **estado** (texto) → Estado actual de la solicitud
- **aceptoCondiciones** (true o false) → Si aceptó las condiciones

### Ejemplo:
```javascript
{
    id: 1,
    nombre: "Carlos",
    edad: 25,
    rol: "usuario",
    permisos: ["leer", "escribir"],
    estado: "pendiente",
    aceptoCondiciones: true
}
```

---

## 3. ¿Cómo funciona? (Proceso)

### Paso 1: Validar datos
- Verifico que el `id` sea número
- Verifico que el `nombre` sea texto
- Verifico que la `edad` sea número válido (18-100)
- Verifico que el `rol` sea texto
- Verifico que `permisos` sea un arreglo no vacío
- Verifico que el `estado` sea texto
- Verifico que `aceptoCondiciones` sea booleano
- Si algo está mal → lanzo un error

**¿Por qué?** Para evitar procesar datos incorrectos que causarían errores de lógica.

### Paso 2: Validar reglas básicas (CALLBACK)
- Uso un **callback** para verificar reglas de negocio
- Verifico si aceptó las condiciones del sistema
- Verifico que sea mayor de edad (>=18)
- Verifico que el rol y permisos sean coherentes
  - Ejemplo: un usuario básico no puede solicitar permisos de administrador
- Si alguna regla falla → rechazo con mensaje
- Si todo está bien → continúo

**¿Qué es un callback?** Es una función que recibe dos parámetros: error y resultado.

### Paso 3: Validación externa (PROMESA)
- Uso una **promesa** para simular validación externa
- Simulo un proceso que tarda tiempo (como consultar una API)
- Este proceso puede:
  - Aprobar → la solicitud se aprueba
  - Rechazar → la solicitud queda en revisión
- En un sistema real esto consultaría bases de datos externas

**¿Qué es una promesa?** Es un objeto que representa el resultado de una operación que tomará tiempo.

### Paso 4: Coordinar todo (ASYNC/AWAIT)
- La función principal usa **async/await**
- `await` espera a que termine cada proceso
- Uso **try/catch** para capturar errores
- El programa nunca se bloquea
- Manejo diferentes tipos de errores de forma específica

---

## 4. Variables que uso

- **aprobadas** → Cuenta solicitudes aprobadas
- **rechazadas** → Cuenta solicitudes rechazadas por reglas
- **enRevision** → Cuenta solicitudes que necesitan revisión manual
- **invalidas** → Cuenta solicitudes con datos incorrectos

**¿Por qué let?** Porque sus valores cambian durante la ejecución del programa.

---

## 5. Funciones que creé

### `validarDatosSolicitud(solicitud)`
- **Qué hace:** Verifica tipos de datos y rangos válidos
- **Qué recibe:** Un objeto (solicitud)
- **Qué retorna:** true si todo está bien, o lanza error
- **Por qué existe:** Para asegurar que los datos sean correctos antes de procesarlos

### `validarReglasBasicas(solicitud, callback)`
- **Qué hace:** Verifica reglas de negocio del sistema
- **Qué recibe:** Un objeto y un callback
- **Qué retorna:** Ejecuta el callback con error o resultado
- **Por qué existe:** Para cumplir con el requisito de usar callback y validar lógica de negocio

### `validacionExternaAsync(solicitud)`
- **Qué hace:** Simula una validación externa asincrónica
- **Qué recibe:** Un objeto (solicitud)
- **Qué retorna:** Una promesa que resuelve o rechaza
- **Por qué existe:** Para cumplir con el requisito de usar promesa y simular procesos externos

### `procesarSolicitudesAcceso(listaSolicitudes)`
- **Qué hace:** Coordina todo el flujo del programa
- **Qué recibe:** Un arreglo de solicitudes
- **Qué retorna:** Nada, pero muestra resultados
- **Por qué existe:** Es la función principal con async/await

### `ejecutarEjercicio3(solicitudes)`
- **Qué hace:** Llama a la función principal
- **Qué recibe:** Un arreglo de solicitudes
- **Por qué existe:** Para exportar y poder usarla desde app.js

---

## 6. Manejo de errores

Uso **try/catch** con manejo específico de tipos de error:

### Try/catch principal:
```javascript
try {
    validarDatosSolicitud(solicitud);
    const reglasValidas = await validarReglasBasicas(...);
    const respuesta = await validacionExternaAsync(solicitud);
    aprobadas++;
} catch (error) {
    if (typeof error === "string") {
        // Error de reglas básicas
        rechazadas++;
    } else {
        // Error de validación de datos
        invalidas++;
    }
}
```

### Try/catch interno para validación externa:
```javascript
try {
    await validacionExternaAsync(solicitud);
    aprobadas++;
} catch (errorExterno) {
    // La solicitud queda en revisión
    enRevision++;
}
```

**¿Por qué múltiples try/catch?** Para manejar diferentes escenarios de error de forma específica.

### Tipos de errores que capturo:
- Tipo de dato incorrecto
- Edad fuera de rango
- Arreglo de permisos vacío
- Usuario no aceptó condiciones
- Rol incompatible con permisos
- Fallo en validación externa

---

## 7. Salida del programa

El programa muestra en la terminal:
```
--- Procesando solicitud ID: 1 - Carlos ---
Datos validados correctamente
Reglas básicas validadas
Validación externa aprobada para Carlos
Solicitud APROBADA
Motivo: Todos los requisitos cumplidos para usuario
```

Si hay error de datos:
```
Solicitud INVALIDA: La edad debe ser un número válido entre 18 y 100
```

Si hay error de reglas:
```
Solicitud RECHAZADA: El usuario no aceptó las condiciones del sistema
```

Si la validación externa falla:
```
Validación externa rechazada para María
Solicitud EN REVISION
Motivo: Requiere validación manual adicional
```

Al final muestra un resumen:
```
RESUMEN FINAL

Total de solicitudes: 6
Aprobadas: 2
Rechazadas: 2
En Revisión: 1
Inválidas: 1
```

---

## 8. ¿Por qué usé cada cosa?

- **Callback:** Para validar reglas básicas y cumplir con el requisito
- **Promesa:** Para simular validación externa asincrónica
- **Async/Await:** Para escribir código asincrónico de forma clara y legible
- **Try/Catch:** Para que el programa no se bloquee y maneje errores correctamente
- **Ciclo for:** Para recorrer todas las solicitudes
- **Condicionales if:** Para tomar decisiones según los datos
- **Math.random():** Para simular el comportamiento impredecible de una API externa

---

## 9. Diferencias con ejercicios anteriores

**Ejercicio 1:**
- Valida requisitos con arreglo de booleanos
- Evalúa prioridad para aprobar/rechazar
- Dos estados finales: aprobada o rechazada

**Ejercicio 2:**
- Valida operaciones bancarias
- Evalúa estado y valor numérico
- Dos estados finales: aprobada o rechazada

**Ejercicio 3:**
- Valida solicitudes de acceso
- Evalúa reglas de negocio complejas
- **Cuatro estados finales:** aprobada, rechazada, en revisión, o inválida
- Validación externa que puede fallar
- Relación entre múltiples campos (rol vs permisos)

Todos usan:
- Callbacks
- Promesas
- Async/Await
- Try/Catch
- Mensajes claros
- Resumen final

---

### Riesgos si los datos son incorrectos

Si los datos ingresados no cumplen con el tipo esperado:
- El programa podría tomar decisiones incorrectas sobre permisos de acceso
- Podrían otorgarse accesos no autorizados
- Se garantiza que estos errores no bloquean el sistema gracias al uso de try/catch
- El sistema clasifica correctamente entre datos inválidos y reglas no cumplidas

---

## 10. Conclusión

Este programa procesa solicitudes de acceso de forma segura:
- Valida datos antes de procesarlos
- Verifica reglas de negocio
- Simula validación externa
- No se bloquea ante errores
- Usa callbacks, promesas y async/await correctamente
- Maneja cuatro estados diferentes (aprobada, rechazada, en revisión, inválida)
- Separa errores de datos de errores de lógica
- Muestra mensajes claros para cada escenario
- Da un resumen final completo
- Garantiza que el flujo no se interrumpa