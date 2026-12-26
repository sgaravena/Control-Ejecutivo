# Visor web GPRO — base de publicación

## Contenido
- `index.html`: visor web adaptable a escritorio y celular.
- `netlify.toml`: configuración mínima de publicación en Netlify.

## Publicar
1. Inicia sesión en Netlify.
2. Arrastra la carpeta `GPRO_Visor_Web` a Netlify Drop o despliega el sitio desde un repositorio.
3. Netlify entregará una URL pública para el visor.

## Estado de esta entrega
Esta es la base visual del visor y el lector de un sobre cifrado AES-GCM en el fragmento de URL:
`#v1.<clave-base64url>.<iv+cifrado-base64url>`

Todavía no está conectada a una base de datos ni integrada con el botón de compartir de la aplicación local. Por lo tanto, no genera enlaces de informes reales por sí sola. La siguiente integración debe:
- serializar los módulos seleccionados,
- cifrar el JSON con AES-GCM,
- almacenar el contenido en un servicio de almacenamiento con identificador corto,
- construir el enlace de lectura con la clave en el fragmento,
- aplicar expiración y revocación si el proveedor lo permite.

No publicar datos reales hasta completar esa integración y probar el flujo de punta a punta.
