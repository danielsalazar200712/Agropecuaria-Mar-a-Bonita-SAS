/**
 * Manejo del Tema (Oscuro/Claro)
 * Se ejecuta al cargar cualquier página para aplicar el tema guardado.
 */

const themeConfig = {
    storageKey: 'app-theme',
    darkClass: 'dark-mode'
};

// Función para aplicar el tema
function applyTheme(isDark) {
    if (isDark) {
        document.documentElement.classList.add(themeConfig.darkClass);
        // Opcional: Para compatibilidad si algún CSS depende de body (aunque recomendados migrar a html)
        if (document.body) document.body.classList.add(themeConfig.darkClass);
    } else {
        document.documentElement.classList.remove(themeConfig.darkClass);
        if (document.body) document.body.classList.remove(themeConfig.darkClass);
    }
}

// Inicializar tema
function initTheme() {
    const savedTheme = localStorage.getItem(themeConfig.storageKey);
    // Si no hay nada guardado, verificamos preferencia del sistema
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    const isDark = savedTheme === 'dark' || (!savedTheme && prefersDark);
    applyTheme(isDark);
}

// Alternar tema (para usar desde el botón)
function toggleTheme() {
    const isDark = document.documentElement.classList.contains(themeConfig.darkClass);
    if (isDark) {
        applyTheme(false);
        localStorage.setItem(themeConfig.storageKey, 'light');
        return false; // Ahora es light
    } else {
        applyTheme(true);
        localStorage.setItem(themeConfig.storageKey, 'dark');
        return true; // Ahora es dark
    }
}

// Ejecutar inmediatamente para evitar "flicker" (parpadeo)
initTheme();

// Exportar para uso en módulos si es necesario, o global
window.toggleTheme = toggleTheme;
