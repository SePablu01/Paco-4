import { auth } from "./firebase-config.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

const link = document.getElementById("user-link"), out = document.getElementById("logout"), msg = document.getElementById("estado");
onAuthStateChanged(auth, user => {
  if (user) {
    link.querySelector("span").textContent = user.displayName || user.email;
    link.removeAttribute("href"); out.hidden = false;
    msg.textContent = "Has iniciado sesión como " + user.email + ".";
  } else {
    link.href = "login.html"; link.querySelector("span").textContent = ""; out.hidden = true;
    msg.textContent = "Inicia sesión o crea una cuenta para continuar.";
  }
});
out.addEventListener("click", () => signOut(auth));
