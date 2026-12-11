import { auth, db } from "./firebase-config.js";
import { createUserWithEmailAndPassword, updateProfile, deleteUser } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { EMAIL_RE, setError, showAlert, initPasswordToggles, firebaseMessage } from "./ui.js";

initPasswordToggles();
const $ = id => document.getElementById(id);
const form = $("form"), alertBox = $("alert");

function validate() {
  let ok = true;
  const req = (id, msg) => { const v = $(id).value.trim(); ok = setError($(id), v ? "" : msg) && ok; return v; };
  req("nombre", "Escribe tu nombre.");
  req("apellidos", "Escribe tus apellidos.");
  const email = req("email", "Escribe tu correo electrónico.");
  if (email) ok = setError($("email"), EMAIL_RE.test(email) ? "" : "El correo no es válido. Ejemplo: nombre@dominio.com") && ok;

  const p1 = $("password").value, p2 = $("password2").value;
  ok = setError($("password"), p1.length >= 8 && /[A-Za-z]/.test(p1) && /\d/.test(p1) ? "" : "Mínimo 8 caracteres, con letras y números.") && ok;
  ok = setError($("password2"), p2 && p1 === p2 ? "" : "Las contraseñas no coinciden.") && ok;

  const f = $("nacimiento").value;
  const age = f ? (Date.now() - new Date(f)) / 31557600000 : 0;
  ok = setError($("nacimiento"), f && age >= 14 && age < 120 ? "" : "Indica una fecha de nacimiento válida (mínimo 14 años).") && ok;

  req("direccion", "Escribe tu dirección postal.");
  ok = setError($("cp"), /^\d{5}$/.test($("cp").value.trim()) ? "" : "El código postal tiene 5 dígitos.") && ok;
  req("localidad", "Escribe tu localidad.");
  ok = setError($("privacidad"), $("privacidad").checked ? "" : "Debes aceptar el tratamiento de datos para registrarte.") && ok;
  return ok;
}

form.addEventListener("submit", async e => {
  e.preventDefault();
  alertBox.hidden = true;
  if (!validate()) { form.querySelector(".invalid input")?.focus(); return; }
  const btn = $("submit"); btn.disabled = true; btn.textContent = "Creando cuenta…";
  let cred;
  try {
    cred = await createUserWithEmailAndPassword(auth, $("email").value.trim(), $("password").value);
    await updateProfile(cred.user, { displayName: $("nombre").value.trim() });
    // La contraseña NUNCA se guarda en Firestore: solo datos de perfil.
    await setDoc(doc(db, "users", cred.user.uid), {
      nombre: $("nombre").value.trim(),
      apellidos: $("apellidos").value.trim(),
      email: cred.user.email,
      fechaNacimiento: $("nacimiento").value,
      direccion: $("direccion").value.trim(),
      codigoPostal: $("cp").value.trim(),
      localidad: $("localidad").value.trim(),
      telefono: $("telefono").value.trim(),
      consentimientoRGPD: true,
      creadoEn: serverTimestamp()
    });
    showAlert(alertBox, "ok", "Cuenta creada. Te llevamos al inicio de sesión…");
    form.reset();
    setTimeout(() => location.href = "login.html?registrado=1", 1500);
  } catch (err) {
    // Si falló el perfil, se borra la cuenta recién creada para no dejar datos a medias.
    if (cred && err.code === "permission-denied") { try { await deleteUser(cred.user); } catch {} }
    showAlert(alertBox, "err", firebaseMessage(err.code));
    btn.disabled = false; btn.textContent = "Crear cuenta";
  }
});
