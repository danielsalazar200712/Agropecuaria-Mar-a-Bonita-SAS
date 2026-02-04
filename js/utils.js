/**
 * Utilidades Generales (Notificaciones, Helpers)
 */

// Manejo de Notificaciones
function requestNotificationPermission() {
    if (!("Notification" in window)) {
        alert("Este navegador no soporta notificaciones de escritorio");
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
document.addEventListener('DOMContentLoaded', initNotificationSwitch);

// Exportar funciones globalmente
window.requestNotificationPermission = requestNotificationPermission;
window.sendNotification = sendNotification;
