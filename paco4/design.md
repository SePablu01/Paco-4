# design.md — Sistema de diseño "Acceso"
Referencia para agentes de IA. **Adaptar los tokens de color/tipografía a la web de la tarea anterior** editando solo `:root` en `css/styles.css` y esta tabla.

## 1. Color
| Token | Valor | Uso |
|---|---|---|
| --c-ink | #14213D | Texto principal, títulos |
| --c-primary | #2B59C3 | Botones principales, enlaces, foco |
| --c-primary-dark | #1F4398 | Hover/activo del botón |
| --c-accent | #F2A541 | Detalles puntuales (barra superior del panel) |
| --c-bg | #EEF2F7 | Fondo de página |
| --c-surface | #FFFFFF | Tarjetas y campos |
| --c-muted | #5B6783 | Textos de ayuda, placeholder |
| --c-border | #C9D2E3 | Bordes de campos |
| --c-error | #B3261E | Errores |
| --c-ok | #1E7B4B | Éxito |

## 2. Tipografía
- Títulos: **Sora** 600/700. Cuerpo: **Public Sans** 400/500/600. Fallback: system-ui, sans-serif.
- Escala: h1 2rem/1.2 · h2 1.25rem · cuerpo 1rem/1.5 · ayuda 0.875rem.
- Frases en minúsculas (sentence case), sin mayúsculas forzadas.

## 3. Tamaños y espaciado
Escala de 4 px: 4, 8, 12, 16, 24, 32, 48. Campo: alto 48 px. Tarjeta: máx. 560 px, padding 32 px (20 px en móvil). Separación entre campos: 16 px.

## 4. Bordes, radios y sombras
Campos y botones radio 10 px; tarjeta 16 px. Borde de campo 1.5 px. Sombra tarjeta: `0 12px 32px rgba(20,33,61,.12)`. Sin sombras en campos.

## 5. Botones y campos
- Botón primario: fondo primary, texto blanco, 600, alto 48 px, ancho completo en formularios.
- Botón secundario/enlace: texto primary, subrayado al hover.
- Campo: fondo blanco, borde --c-border, icono a la izquierda (20 px), botón ojo a la derecha en contraseñas.
- Etiqueta siempre visible sobre el campo (no solo placeholder). Placeholder en --c-muted.

## 6. Estados
| Estado | Campo | Botón |
|---|---|---|
| Normal | borde --c-border | primary |
| Foco | borde primary + anillo 3 px rgba(43,89,195,.25) | anillo visible |
| Activo | — | primary-dark, translateY(1px) |
| Error | borde --c-error + mensaje rojo con `role="alert"` | — |
| Deshabilitado | fondo #E6EAF2, texto muted, cursor not-allowed | opacidad .6 |

## 7. Responsive
Mobile-first. Breakpoint único a 600 px: filas de 2 columnas pasan a 1. Objetivos táctiles ≥ 44 px. Respetar `prefers-reduced-motion`.

## 8. Iconos y gráficos
Iconos SVG inline de trazo (stroke 1.8 px, 20 px, `currentColor`, extremos redondeados). Sin imágenes decorativas. Un único acento gráfico: barra superior de 6 px en --c-accent en la tarjeta.

## 9. Textos
Verbos claros ("Crear cuenta", "Iniciar sesión"). Los errores dicen qué pasó y cómo arreglarlo; no se disculpan.
