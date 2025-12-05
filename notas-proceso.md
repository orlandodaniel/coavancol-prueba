## 📝 Notas sobre el Proceso Técnico

-----

  * **Adaptación al *Stack***

      * Debido a que **React y TypeScript** no son mi *stack* habitual, tuve que estudiar la noche anterior para la prueba.
      * Aprender mucha sintaxis nueva en tan poco tiempo fue un reto. Le pedí ayuda a Gemini para identificar la sintaxis necesaria basándose en mis conocimientos de JavaScript y en los requisitos de la prueba.

  * **Errores de *Hooks* y *Lifecycle***

      * Encontré el error `"React has detected a change in the order of Hooks called by AsociadosList"`, el cual se debía a la jerarquía o el orden de ejecución de los *hooks* en React.
      * Tuve dificultad para entender la necesidad de agregar un **array de dependencia vacío (`[]`)** en `useEffect` para asegurar que el efecto se ejecutara **solo una vez al montar** el componente.

  * **Sintaxis y Retrasos**

      * Varios **pequeños errores de sintaxis** (debido a que el *stack* es nuevo para mí) me retrasaron, ya que tuve que revisar constantemente la documentación para encontrar la sintaxis correcta.

  * **Manejo de Eventos (DOM)**

      * Se me complicó la forma de **capturar el evento** para la actualización de un campo, especialmente en la línea:
        ```typescript
        const select = e.currentTarget.previousSibling as HTMLSelectElement;
        ```
        No entendía esa sintaxis de acceso al DOM y solo la copié y pegué.

  * **Simulación de *Backend***

      * Fue complicado conectar al "backend" haciendo una **simulación** de cómo funcionaría, sin poder hacer muchas pruebas reales o tener un servidor de desarrollo.

  * **Validaciones y Transiciones de Estado**

      * No sabía cómo implementar las validaciones para pasar de un estado a otro. Para esto, usé Gemini, que me recomendó utilizar el tipo genérico **`Record`** de TypeScript.

  * **Tipado de la Respuesta de la API**

      * Fue un reto asegurar el **tipado correcto de la respuesta del `fetch`** dentro del *hook* `useAsociados`, ya que la propiedad `aporte_49900_pagado` no estaba presente en **todos** los registros del JSON.
      * Lo resolví utilizando una `interface` y haciendo la propiedad **opcional** con el signo de interrogación: `?`.

* **Estructura de los Commits**

      * Fue un reto tener que describir lo mejor posible el commit en solo 5 Palabras considero que es muy poco.
      * Intente hacerlo lo mejor que pude.

## Cumplimiento de Requisitos

- **Frontend (Tarea 1):** Componente `AsociadosList` creado con `useAsociados`, filtro con `<select>` y tabla renderizada. Ordenamiento alfabético aplicado.
- **Backend (Tarea 2):** Lógica `executeUpdatePipeline` implementada con validación de estados y simulación de éxito/error.
- **Validación (Tarea 3):** Bloqueo de avance a "Pendiente Jurídico" si `aporte_49900_pagado` es `false` en la lógica de backend.
- **Plus:** Se implementó la validación de transiciones lógicas y el registro de `ultima_actualizacion` en el objeto de respuesta.

- **No cumple con hacer el POST:** Debido a la manera en que trabaje el "backend" se centra solo en la logica y hace una minima simulacion de la peticion POST 