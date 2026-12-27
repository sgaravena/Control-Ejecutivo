# Visor Ejecutivo GPRO · PEM

Visor web de consulta para los informes publicados desde la Planta Ejecutiva GPRO.

## Estructura
- `index.html`: interfaz ejecutiva responsive para escritorio y celular; 11 módulos.
- `assets/logo-gpro.png`: identidad gráfica Due Diligence / GPRO.
- `netlify/functions/publish.mjs`: recibe y almacena publicaciones cifradas.
- `netlify/functions/report.mjs`: entrega el informe cifrado por identificador.
- `netlify.toml`: configuración de publicación.
- `package.json`: dependencia de Netlify Blobs.

## Publicación
El repositorio está conectado al sitio Netlify. Los cambios en `main` activan el despliegue automático.
Sitio: https://fancy-peony-c8f381.netlify.app/

## Uso
1. Abrir la aplicación local Planta Ejecutiva GPRO.
2. Cargar el Libro Maestro actualizado.
3. Seleccionar **Publicar informe**.
4. Compartir el enlace completo generado. El fragmento `#v1...` contiene la clave necesaria para descifrar el contenido en el navegador.
5. El visor público es de solo lectura; no expone el Libro Maestro directamente.

## Seguridad y operación
- El contenido del informe se cifra en el navegador con AES-GCM antes de enviarse.
- La clave de descifrado viaja en el fragmento de la URL, que no se envía al servidor en solicitudes HTTP.
- Netlify Blobs almacena el contenido cifrado.
- Los informes no tienen expiración automática ni mecanismo de revocación configurado actualmente. Para retirar un informe, se debe implementar una política de eliminación de registros.
- No compartir enlaces en canales públicos: cualquier persona que posea el enlace completo puede consultar el informe.

## Revisión visual
- Paleta GPRO naranja, negro, grafito y grises suaves.
- Superficies de contenido en gris claro para reducir el exceso de blanco.
- Encabezado con logo y texto centrados en móviles.
- Navegación horizontal desplazable en pantallas pequeñas.
- Tablas con desplazamiento horizontal cuando el ancho no permite mostrarlas completas.

## Validación
Revisar en escritorio y celular un enlace real recién publicado, además de probar el enlace raíz sin informe y un enlace inválido.
