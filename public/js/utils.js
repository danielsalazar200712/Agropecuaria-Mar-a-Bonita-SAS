/**
 * Utilidades Generales (Notificaciones, Helpers)
 */

// Manejo de Notificaciones
function requestNotificationPermission() {
    if (!("Notification" in window)) {
        showToast("Este navegador no soporta notificaciones de escritorio", "error");
        return;
    }

    Notification.requestPermission().then((permission) => {
        if (permission === 'granted') {
            new Notification("Agropecuaria María Bonita", {
                body: "¡Notificaciones activadas correctamente!",
                icon: "../images/favicon_new.png"
            });
            localStorage.setItem('notifications-enabled', 'true');
        }
    });
}

function sendNotification(title, body) {
    if (Notification.permission === "granted" && localStorage.getItem('notifications-enabled') === 'true') {
        new Notification(title, {
            body: body,
            icon: "../images/favicon_new.png"
        });
    }
}

// Inicializar estado del switch de notificaciones si existe en la página
function initNotificationSwitch() {
    const notifySwitch = document.getElementById('notificationToggle');
    if (notifySwitch) {
        // Verificar estado actual
        if (Notification.permission === 'granted' && localStorage.getItem('notifications-enabled') === 'true') {
            notifySwitch.checked = true;
        }

        notifySwitch.addEventListener('change', (e) => {
            if (e.target.checked) {
                requestNotificationPermission();
            } else {
                localStorage.setItem('notifications-enabled', 'false');
            }
        });
    }
}

// Ejecutar init al cargar
document.addEventListener('DOMContentLoaded', () => {
    initNotificationSwitch();
    initNetworkMonitor();
});

// Monitor de Conexión (Offline/Online) para PWA
function initNetworkMonitor() {
    window.addEventListener('offline', () => {
        showToast("Estás sin conexión. Los datos se guardarán localmente.", "error");
        // Opcional: Agregar un banner visual o clase al body
        document.body.classList.add('offline-mode');
    });

    window.addEventListener('online', () => {
        showToast("Conexión restaurada. Sincronizando datos con la nube...", "success");
        document.body.classList.remove('offline-mode');
    });

    // Comprobar estado inicial al cargar
    if (!navigator.onLine) {
        document.body.classList.add('offline-mode');
    }
}

// Exportar funciones globalmente
// Toast Notification System
function showToast(message, type = "info") {
    // 1. Get or Create Container
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    // 2. Define Icon based on type
    let iconClass = 'fa-solid fa-circle-info';
    if (type === 'success') iconClass = 'fa-solid fa-circle-check';
    if (type === 'error') iconClass = 'fa-solid fa-circle-exclamation';

    // 3. Create Toast Element
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="${iconClass}"></i>
        <span>${message}</span>
    `;

    // 4. Append to Container
    container.appendChild(toast);

    // 5. Auto Remove after 3 seconds
    setTimeout(() => {
        toast.classList.add('hide'); // Add exit animation class
        toast.addEventListener('animationend', () => {
            toast.remove();
            if (container.children.length === 0) {
                container.remove();
            }
        });
    }, 3000);
}

// Exportar funciones globalmente
window.requestNotificationPermission = requestNotificationPermission;
window.sendNotification = sendNotification;
window.showToast = showToast;
