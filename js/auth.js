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
            console.log("Sesión iniciada:", userCredential.user.uid);

            // alert("Inicio de sesión exitoso");
            // Redirigir al dashboard
            window.location.href = "Pages/dashboard.html";

        } catch (error) {
            console.error("Error en login:", error);
            let message = "Correo o contraseña incorrectos.";
            showError(loginError, message);
        }
    });
}

function showError(element, message) {
    element.textContent = message;
    element.style.display = 'block';
}
