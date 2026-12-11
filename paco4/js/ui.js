export const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

export function setError(input, msg) {
  const field = input.closest(".field") || input.closest(".check");
  field.classList.toggle("invalid", !!msg);
  input.setAttribute("aria-invalid", msg ? "true" : "false");
  const err = field.querySelector(".error");
  if (err) err.textContent = msg || "";
  return !msg;
}

export function showAlert(box, type, msg) {
  box.className = "alert " + type;
  box.textContent = msg;
  box.hidden = false;
}

export function initPasswordToggles() {
  document.querySelectorAll(".toggle").forEach(btn => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.target);
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.setAttribute("aria-label", show ? "Ocultar contraseña" : "Mostrar contraseña");
      btn.setAttribute("aria-pressed", String(show));
    });
  });
}

const BAD = "Correo o contraseña incorrectos. Revísalos e inténtalo de nuevo.";
export function firebaseMessage(code) {
  return ({
    "auth/email-already-in-use": "Ya existe una cuenta con este correo. Inicia sesión o usa otro correo.",
    "auth/invalid-credential": BAD, "auth/wrong-password": BAD, "auth/user-not-found": BAD,
    "auth/too-many-requests": "Demasiados intentos. Espera unos minutos e inténtalo de nuevo.",
    "auth/network-request-failed": "No hay conexión con el servidor. Comprueba tu red.",
    "auth/weak-password": "La contraseña es demasiado débil. Usa al menos 8 caracteres.",
    "permission-denied": "No tienes permiso para guardar estos datos."
  })[code] || "Ha ocurrido un error inesperado. Inténtalo de nuevo.";
}
