import { auth, db } from "./firebase-config.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { EMAIL_RE, setError, showAlert, initPasswordToggles, firebaseMessage } from "./ui.js";

initPasswordToggles();
const $ = id => document.getElementById(id);
const alertBox = $("alert");
if (new URLSearchParams(location.search).has("registrado")) showAlert(alertBox, "ok", "Cuenta creada. Ya puedes iniciar sesión.");

$("form").addEventListener("submit", async e => {
  e.preventDefault();
  const email = $("email").value.trim(), pass = $("password").value;
  let ok = setError($("email"), !email ? "Escribe tu correo electrónico." : EMAIL_RE.test(email) ? "" : "El correo no es válido. Ejemplo: nombre@dominio.com");
  ok = setError($("password"), pass ? "" : "Escribe tu contraseña.") && ok;
  if (!ok) return;

  const btn = $("submit"); btn.disabled = true; btn.textContent = "Entrando…";
  try {
    const { user } = await signInWithEmailAndPassword(auth, email, pass);
    // Fecha y hora del acceso: las pone el servidor, no el navegador.
    await addDoc(collection(db, "users", user.uid, "accesos"), {
      fecha: serverTimestamp(),
      navegador: navigator.userAgent.slice(0, 200)
    });
    location.href = "index.html";
  } catch (err) {
    showAlert(alertBox, "err", firebaseMessage(err.code));
    btn.disabled = false; btn.textContent = "Iniciar sesión";
  }
});
