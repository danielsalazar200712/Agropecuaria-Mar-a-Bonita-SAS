import { auth, db } from './firebase-config.js';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// --- Register (Disabled for Security) ---
// El registro público ha sido deshabilitado. Solo los administradores pueden crear cuentas desde el panel interno.

// --- Login ---
const loginForm = document.getElementById('loginForm');
const loginError = document.getElementById('loginError');

if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        loginError.style.display = 'none';

        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        try {
            console.log("Intentando iniciar sesión...");
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Verificar si el usuario existe en la base de datos y está activo
            try {
                // Importar getDoc dinámicamente o usar el import existente si ajustamos imports arriba
                // Como 'doc' y 'setDoc' ya están importados arriba, necesitamos 'getDoc'
                const { getDoc } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");
                const docRef = doc(db, "users", user.uid);
                const docSnap = await getDoc(docRef);

                if (!docSnap.exists()) {
                    throw new Error("Usuario no encontrado en registros.");
                }

                const userData = docSnap.data();
                // Verificar si está activo (si el campo existe)
                if (userData.active === false) {
                    throw new Error("Cuenta desactivada. Contacte al administrador.");
                }

                // Opcional: Guardar rol en localStorage para uso rápido en UI
                localStorage.setItem('userRole', userData.role || 'employee');

            } catch (dbError) {
                console.error("Acceso denegado:", dbError);
                // Si falla la verificación de DB (ej: usuario borrado/desactivado de la lista), cerramos sesión Auth
                await auth.signOut();
                throw new Error(dbError.message || "Acceso denegado. Contacte al administrador.");
            }

            console.log("Sesión iniciada y verificada:", user.uid);
            showToast("¡Bienvenido de nuevo!", "success");

            // Iniciar Lluvia de Aguacates
            startAvocadoRain();

            // Redirigir al dashboard después de la animación (2.5 segundos)
            setTimeout(() => {
                window.location.href = "Pages/dashboard.html";
            }, 2500);

        } catch (error) {
            console.error("Error en login:", error);
            let message = "Correo o contraseña incorrectos.";
            if (error.message.includes("Acceso denegado")) {
                message = "Acceso denegado. Contacte al administrador.";
            }
            showError(loginError, message);
        }
    });

    // --- Forgot Password ---
    const forgotPasswordBtn = document.getElementById('forgotPassword');
    if (forgotPasswordBtn) {
        forgotPasswordBtn.addEventListener('click', async (e) => {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            
            if (!email) {
                showToast("Por favor ingresa tu correo en el campo de arriba para restablecer la contraseña.", "info");
                document.getElementById('loginEmail').focus();
                return;
            }

            try {
                await sendPasswordResetEmail(auth, email);
                showToast("¡Correo enviado! Revisa tu bandeja de entrada o spam para restablecer tu contraseña.", "success");
            } catch (error) {
                console.error("Error enviando email de recuperación:", error);
                if (error.code === 'auth/user-not-found') {
                    showToast("No hay ninguna cuenta registrada con este correo.", "error");
                } else if (error.code === 'auth/invalid-email') {
                    showToast("El formato del correo es inválido.", "error");
                } else {
                    showToast("Error al enviar el correo. Intenta de nuevo más tarde.", "error");
                }
            }
        });
    }
}

function startAvocadoRain() {
    const container = document.body;
    const avocadoCount = 40; // Cantidad de aguacates

    for (let i = 0; i < avocadoCount; i++) {
        const avocado = document.createElement('div');
        avocado.classList.add('avocado-rain');
        avocado.innerText = '🥑'; // Emoji de aguacate

        // Posición horizontal aleatoria
        avocado.style.left = Math.random() * 100 + 'vw';

        // Duración de caída aleatoria (entre 1s y 3s)
        const duration = Math.random() * 2 + 1;
        avocado.style.animationDuration = duration + 's';

        // Tamaño aleatorio
        avocado.style.fontSize = (Math.random() * 1.5 + 1.5) + 'rem';

        container.appendChild(avocado);

        // Remover elemento después de la animación
        setTimeout(() => {
            avocado.remove();
        }, duration * 1000);
    }
}

function showError(element, message) {
    element.textContent = message;
    element.style.display = 'block';
    showToast(message, 'error');
}
