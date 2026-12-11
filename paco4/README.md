# Registro y autenticación web con IA + Firebase

HTML + CSS + JavaScript (módulos ES) con Firebase Authentication y Cloud Firestore.

## Estructura
```
index.html  registro.html  login.html
css/styles.css          js/{firebase-config,ui,registro,login,session}.js
design.md               firestore.rules
docs/capturas/          (pon aquí las capturas)
```

## Puesta en marcha
1. Consola Firebase → crear proyecto → **Authentication** → Método de acceso → activar *Correo/contraseña*.
2. **Firestore Database** → crear base de datos → pestaña *Reglas* → pegar `firestore.rules` → Publicar.
3. Configuración del proyecto → Tus apps → Web → copiar la config en `js/firebase-config.js`.
4. Authentication → Configuración → *Dominios autorizados*: añadir tu dominio de despliegue (localhost ya viene).
5. Servir en local (los módulos ES no funcionan abriendo el archivo directamente):
   `python3 -m http.server 5500` y abrir http://localhost:5500
6. (Opcional) Desplegar: `npm i -g firebase-tools && firebase login && firebase init hosting && firebase deploy`.

## Seguridad y datos
- Las contraseñas las gestiona solo Firebase Authentication; nunca se guardan en Firestore.
- Las reglas limitan cada usuario a sus datos; los accesos son inmutables y la fecha la pone el servidor.
- La config web de Firebase no es secreta; protege la API key restringiéndola por dominio en Google Cloud Console.
- Rellena en `registro.html` el responsable y el contacto del aviso legal.

---
# MEMORIA (completa tus datos)
## 1. Herramientas y modelos
| Herramienta | Proveedor | Modelo | Gratis/Pago | Dificultades |
|---|---|---|---|---|
| (Cline / Continue…) | (Google AI Studio / OpenRouter…) | (modelo) | (gratis/pago) | (límites de cuota, contexto…) |

## 2. Proceso de desarrollo
Resume cada fase: requisitos → design.md → planificación → implementación → Firebase → revisión → pruebas.

## 3. Prompts utilizados (ejemplos) y cambios del agente
1. *"Lee design.md y crea registro.html y login.html respetando los tokens…"* → cambios: …
2. *"Revisa registro.js y busca fallos de validación y seguridad."* → cambios: …
3. *"Escribe reglas de Firestore que impidan leer datos de otros usuarios."* → cambios: …

## 4. Pruebas realizadas
Registro correcto · correo duplicado · contraseñas distintas · login incorrecto · login correcto (documento nuevo en `users/{uid}/accesos`) · móvil.

## 5. Capturas
Ver `docs/capturas/`.
