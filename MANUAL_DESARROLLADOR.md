# Manual del Desarrollador - Agropecuaria María Bonita SAS

Este documento sirve como guía técnica completa para entender, mantener y ampliar el sistema de gestión de Agropecuaria María Bonita. Está diseñado para que nuevos desarrolladores se familiaricen rápidamente con la arquitectura y el flujo de trabajo.

---

## 🏗️ 1. Arquitectura del Proyecto

El proyecto es una **Single Page Application (SPA) ligera** construida con tecnologías web estándar (Vanilla JS, HTML5, CSS3) y respaldada por **Firebase** como backend-as-a-service.

### Stack Tecnológico:
- **Frontend**: HTML5 Semántico, CSS3 (Variables CSS, Flexbox/Grid), JavaScript ES6+ (Módulos).
- **Backend / Base de Datos**: Google Firebase (Firestore NoSQL).
- **Autenticación**: Firebase Authentication (Email/Password).
- **Hosting**: Firebase Hosting.
- **Librerías Externas**:
  - `Chart.js` (Gráficos estadísticos).
  - `jspdf` & `jspdf-autotable` (Generación de reportes PDF).
  - `FontAwesome` (Iconografía).

---

## 📂 2. Estructura de Directorios

```
/ (Raíz)
├── css/
│   └── style.css          # Estilos globales, variables de tema (Dark/Light) y componentes.
├── js/
│   ├── auth.js            # Lógica de Autenticación (Login, Registro, Logout).
│   ├── firebase-config.js # Configuración e inicialización de Firebase SDK.
│   ├── theme.js           # Manejo del tema oscuro/claro y persistencia en localStorage.
│   └── utils.js           # Funciones auxiliares (Notificaciones, Formateo de fechas).
├── Pages/                 # Vistas de la aplicación (Módulos)
│   ├── dashboard.html     # Panel principal con accesos directos.
│   ├── empleados.html     # Gestión de usuarios (CRUD) - Solo Admins.
│   ├── estadisticas.html  # Menú de estadísticas.
│   ├── reportes.html      # Generador de informes PDF trimestrales.
│   ├── stats_*.html       # Módulos específicos de datos (Producción, Sanidad, Nutrición).
│   └── configuracion.html # Ajustes de usuario.
├── images/                # Assets gráficos (Logos, Iconos, Favicons).
├── index.html             # Punto de entrada (Login).
├── firestore.rules        # Reglas de seguridad de la base de datos (CRÍTICO).
└── manifest.json          # Configuración para PWA (Progressive Web App).
```

---

## 🔑 3. Módulos Principales y Flujo de Datos

### A. Autenticación y Seguridad (`js\auth.js`)
- **Login**: Verifica credenciales contra Firebase Auth y consulta Firestore para validar el estado `active: true` y el rol del usuario.
- **Roles**:
  - `admin`: Acceso total, puede crear/borrar usuarios y eliminar registros históricos.
  - `employee`: Puede ver y crear registros operativos (producción, sanidad), pero no borrar historial ni gestionar usuarios.
- **Registro**: El registro público está **deshabilitado por seguridad**. Los usuarios solo pueden ser creados por un administrador desde `Pages/empleados.html`.

### B. Gestión de Datos (Firestore)
La base de datos se estructura en colecciones principales:
- `users`: Perfiles de usuario (Rol, Estado, Email).
- `stats_production`: Registros de cosecha (Kilos, Calibre, Loten).
- `stats_sanidad`: Monitoreo de plagas y enfermedades.
- `stats_nutricion` / `stats_aplicaciones`: Registro de insumos y fertilizantes.

**Nota Importante**: Las operaciones de escritura/lectura se realizan directamente desde el cliente usando el SDK de Firebase Web. La seguridad se garantiza mediante **Firestore Rules**.

### C. Reportes (`Pages\reportes.html`)
- Utiliza `jspdf` para generar documentos PDF dinámicos en el navegador del cliente.
- Consulta las colecciones de estadísticas filtrando por rango de fechas (últimos 3 meses por defecto).

---

## 🛡️ 4. Seguridad Implementada

Se han implementado capas de seguridad para proteger la integridad de los datos:
1.  **Reglas de Firestore (`firestore.rules`)**:
    -   Bloquean escrituras de usuarios no autenticados.
    -   Impiden que un usuario se asigne a sí mismo el rol de `admin`.
    -   Restringen el borrado de datos históricos (solo `admin`).
2.  **Validación de Estado Activo**:
    -   Al hacer login, se verifica el campo `active` en el documento del usuario.
    -   Si un usuario es "Eliminado" desde el panel de empleados, su campo `active` pasa a `false` (o se borra el documento), revocando su acceso inmediatamente.

---

## 🐛 5. Guía de Solución de Problemas (Troubleshooting)

### Problema: "No puedo iniciar sesión aunque la contraseña es correcta"
-   **Causa Probable**: El usuario ha sido desactivado o eliminado por un administrador, o su rol no está definido correctamente en Firestore.
-   **Solución**: Verificar en Firebase Console si el documento del usuario existe en la colección `users` y tiene el campo `active: true`.

### Problema: "No se cargan los gráficos en Estadísticas"
-   **Causa Probable**: Permisos insuficientes o bloqueo de scripts de terceros (Chart.js).
-   **Solución**:
    1.  Revisar la consola del navegador (F12) por errores en rojo.
    2.  Verificar que las reglas de Firestore permitan la lectura (`allow read`) a la colección correspondiente.

### Problema: "Error al crear un empleado nuevo"
-   **Causa Probable**: El usuario actual no tiene rol de `admin`.
-   **Solución**: Solo los administradores pueden crear usuarios. Verificar el campo `role` del usuario actual en la base de datos.

### Problema: "Los cambios en el código no se ven reflejados"
-   **Causa Probable**: Caché del navegador.
-   **Solución**: Forzar recarga con `Ctrl + F5` o `Cmd + Shift + R`. Al ser una PWA, el Service Worker (`sw.js`) podría estar sirviendo una versión antigua. (Intentar "Unregister" en Application > Service Workers).

---

## 🚀 6. Despliegue

El proyecto está configurado para **Firebase Hosting**.

**Comandos de despliegue**:
```bash
# 1. Instalar Firebase Tools (si no se tiene)
npm install -g firebase-tools

# 2. Iniciar sesión
firebase login

# 3. Desplegar
firebase deploy
```

---

_Documento actualizado: Febrero 2026_
