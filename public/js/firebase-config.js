import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { initializeFirestore, persistentLocalCache, persistentMultipleTabManager } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

// Tu configuración de Firebase
const firebaseConfig = {
    apiKey: "AIzaSyAweEE5SRKIz2Yh62extCtPwAwLFePxCi8",
    authDomain: "agropecuaria-maria-bonita-sas.firebaseapp.com",
    projectId: "agropecuaria-maria-bonita-sas",
    storageBucket: "agropecuaria-maria-bonita-sas.firebasestorage.app",
    messagingSenderId: "158496346125",
    appId: "1:158496346125:web:4c6218b7cdbdbfcbba4544",
    measurementId: "G-BENWDWCS3S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Inicializar Firestore con Persistencia Offline (Modo PWA sin conexión)
const db = initializeFirestore(app, {
    localCache: persistentLocalCache({tabManager: persistentMultipleTabManager()})
});

const storage = getStorage(app);

export { auth, db, storage };