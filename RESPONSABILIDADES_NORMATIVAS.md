# Límites y Responsabilidades del Analista/Desarrollador (AD)
**Proyecto: Agropecuaria María Bonita SAS**

Este documento define el alcance, las responsabilidades éticas/legales y los límites de actuación del rol de Analista y Desarrollador (AD) frente al proyecto.

---

## 1. Responsabilidades Técnicas (El "Deber Ser")

### A. Integridad de los Datos
*   **Responsabilidad:** Garantizar que el sistema procese, almacene y recupere la información de manera exacta y sin alteraciones no autorizadas.
*   **Acción:** Implementar validaciones en formularios (ej: no permitir texto en campos de "Kilos") y asegurar copias de seguridad (Backups automáticos en Firebase).

### B. Seguridad y Control de Acceso
*   **Responsabilidad:** Implementar mecanismos para impedir accesos no autorizados.
*   **Límite:** El AD es responsable de *crear la puerta blindada* (Login, Reglas de Firestore), pero **NO** es responsable si un usuario comparte su contraseña o deja su sesión abierta en un computador público (Ingeniería Social).

### C. Confidencialidad (Habeas Data)
*   **Normativa (Colombia):** Cumplimiento de la Ley 1581 de 2012 sobre Protección de Datos Personales.
*   **Responsabilidad del AD:** Asegurar que los datos sensibles (teléfonos, correos de empleados) no sean accesibles públicamente o por scripts de terceros.
*   **Límite:** El AD no define la política de privacidad de la empresa ni el uso que la Gerencia dé a esos datos.

---

## 2. Límites del Rol (Lo que NO es tu responsabilidad)

### A. Veracidad de la Información
El sistema registra lo que los usuarios ingresan. Si un operario reporta "1000 Kilos" cuando en realidad fueron "500", eso es un fallo operativo/humano, no del software.
*   **Límite:** El software no puede validar la verdad física, solo la coherencia de los datos (ej: que no sean números negativos).

### B. Decisiones de Negocio
El AD provee las herramientas (Gráficos, Reportes), pero no toma decisiones basadas en ellas.
*   **Ejemplo:** Si el reporte muestra una caída en la producción, es responsabilidad de la Gerencia tomar acciones correctivas, no del desarrollador.

### C. Fallos de Terceros
El proyecto depende de servicios externos (Google Firebase, Proveedores de Internet).
*   **Límite:** El AD no es responsable por caídas mundiales de Google o cortes de internet en la finca que impidan el acceso al sistema en la nube.

---

## 3. Propiedad Intelectual y Código Fuente

*   **Código:** El código fuente desarrollado bajo contrato suele pertenecer a la empresa (Agropecuaria María Bonita SAS), salvo acuerdo contrario.
*   **Librerías:** El uso de librerías Open Source (Chart.js, jsPDF) se rige por sus respectivas licencias (MIT, Apache), las cuales permiten uso comercial pero eximen de garantías.

---

## 4. Mantenimiento y Garantía

*   **Software "As Is":** El software se entrega "tal cual" funciona en el momento del despliegue.
*   **Evolución:** Los navegadores web (Chrome, Edge) se actualizan constantemente. Funcionalidades que hoy sirven podrían requerir ajustes en 1 o 2 años. Esto entra en un contrato de "Mantenimiento", no de "Desarrollo inicial".

---

_Este documento es informativo y busca clarificar expectativas. Se recomienda anexarlo al contrato de prestación de servicios o acta de entrega._
