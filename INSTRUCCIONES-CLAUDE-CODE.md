# Invitación de XV años: contexto para Claude Code

## Qué es
Sitio estático para la fiesta de XV años de la hermana de Ludwing (30 de enero de 2027, Finca El Plan).
Va publicado en **GitHub Pages**, sin servidor ni base de datos.

- `index.html`: la invitación que ve cada invitado. Su nombre y sus cupos viajan en el enlace (`?i=` con JSON `{n: nombre, c: cupos}` en base64url). Sin `?i=` se muestra una invitación general.
- `panel.html`: el panel de Ludwing para agregar invitados, editar todos los textos, subir fotos y música y cambiar el estilo.
- `app.js`: toda la lógica, compartida por las dos páginas (`<body data-page="inv|panel">`).
- `estilos.css`: todos los estilos.
- `datos.json`: el contenido (textos, fotos, estilo e invitados). Lo escribe el panel; al inicio trae casi nada y `app.js` completa con valores por defecto.
- `fotos/`, `musica/`: archivos que sube el panel (`fotos/portada.jpg`, `fotos/padres.jpg`, `fotos/g-*.jpg`, `musica/cancion.mp3`).

### Cómo guarda el panel
Usa la API de contenidos de GitHub (`PUT /repos/{owner}/{repo}/contents/{path}`) con un **token fine-grained** que Ludwing pega en la pestaña "Publicar". El token queda solo en el `localStorage` de su navegador. **Nunca debe ir dentro del repositorio.**
En `*.github.io` el panel detecta solo el usuario y el repositorio. Después de cada guardado, Pages tarda de 1 a 2 minutos en mostrar el cambio.

### Regla importante del diseño
El vestido de la quinceañera es **morado y es secreto**. Ningún texto, color, paleta ni imagen por defecto puede insinuar morado, lila, lavanda o violeta. No agregues paletas de esos tonos.

## Lo que hay que hacer
1. Revisa que tengas `git` y `gh` (GitHub CLI) con sesión iniciada (`gh auth status`). Si falta la sesión, pídele a Ludwing que corra `gh auth login`.
2. Pregúntale a Ludwing cómo quiere el nombre del repositorio, porque define el enlace. Sugerencia: `xv-<nombre-de-su-hermana>` en minúsculas y sin tildes.
3. Dentro de esta carpeta: `git init -b main`, haz un commit con todo y crea el repositorio **público** (Pages gratis lo exige) con `gh repo create <nombre> --public --source . --push`.
4. Activa GitHub Pages desde la rama `main`, carpeta raíz:
   `gh api -X POST repos/<usuario>/<nombre>/pages -f "source[branch]=main" -f "source[path]=/"`
5. En `index.html`, reemplaza `URL_DEL_SITIO` por la URL real sin barra final (por ejemplo `https://usuario.github.io/xv-nombre`). Así se ve la vista previa al compartir por WhatsApp. Haz commit y push.
6. Espera a que Pages termine de publicar (`gh api repos/<usuario>/<nombre>/pages/builds/latest`) y comprueba que respondan:
   - `https://<usuario>.github.io/<nombre>/`
   - `https://<usuario>.github.io/<nombre>/panel.html`
7. Guía a Ludwing paso a paso para crear el token. No lo crees ni lo guardes tú:
   GitHub › Settings › Developer settings › Personal access tokens › Fine-grained tokens › Generate new token.
   - Repository access: *Only select repositories* › este repositorio.
   - Permissions › Repository permissions › **Contents: Read and write**.
   - Expiración: hasta después de la fiesta (por ejemplo, marzo de 2027).

   Después, él abre `panel.html`, va a "Publicar", pega el token y toca "Guardar y probar conexión".
8. Pídele que agregue un invitado de prueba desde el panel y que abra su enlace en el celular para confirmar que todo funciona.
9. Al final, dale las dos direcciones: la invitación y el panel.

## No hagas
- No cambies el diseño ni la lógica si no te lo pide.
- No subas ningún token ni archivo `.env`.
- No hagas privado el repositorio, porque Pages gratis dejaría de funcionar.
