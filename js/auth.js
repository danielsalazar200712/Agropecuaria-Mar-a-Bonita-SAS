import { auth, db } from './firebase-config.js';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// --- Register ---
const registerForm = document.getElementById('registerForm');
const registerError = document.getElementById('registerError');

if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        registerError.style.display = 'none';

        const name = document.getElementById('regName').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;
        const confirmPassword = document.getElementById('regConfirmPassword').value;

        if (password !== confirmPassword) {
            showError(registerError, "Las contraseñas no coinciden.");
            return;
        }

        try {
            console.log("Intentando registrar usuario...");
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Guardar datos adicionales en Firestore
            await setDoc(doc(db, "users", user.uid), {
                name: name,
                email: email,
                createdAt: new Date().toISOString()
            });

            console.log("Usuario registrado con éxito:", user.uid);
            // alert("Cuenta creada con éxito. ¡Bienvenido!");
            // Redirigir al dashboard o página principal
            window.location.href = "Pages/dashboard.html";

        } catch (error) {
            console.error("Error en registro:", error);
            let message = "Error al crear la cuenta.";
            if (error.code === 'auth/email-already-in-use') {
                message = "Este correo ya está registrado.";
            } else if (error.code === 'auth/weak-password') {
                message = "La contraseña debe tener al menos 6 caracteres.";
            }
            showError(registerError, message);
        }
    });
}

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
            } catch (dbError) {
                console.error("Acceso denegado:", dbError);
                // Si falla la verificación de DB (ej: usuario borrado de la lista), cerramos sesión Auth
                await auth.signOut();
                throw new Error("Acceso denegado. Contacte al administrador.");
            }

            console.log("Sesión iniciada y verificada:", user.uid);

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
}
