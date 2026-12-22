# Detección regional en Railway

Esta primera entrega **no restringe páginas por sí sola**. Prepara la variable
Nginx `$geo_region` para seleccionar contenido en la siguiente entrega.

- Sin `GEO_ENABLED` o con `false`: `uy` para todos (sitio completo actual).
- Con `true`: solo `CF-IPCountry: UY` junto con el secreto correcto
  recibe `uy`. Todos los demás reciben `international`, incluso países
  desconocidos, conexiones directas a Railway o secreto ausente/inválido.
- Otras opciones de activación: solo internacional. No usar parámetros,
  cookies ni preferencias de idioma para determinar permisos.

## Activación (solo después de desplegar ambas entregas)

1. Verificar proxy naranja, TLS Full (strict) al origen y
   [geolocalización IP](https://developers.cloudflare.com/fundamentals/reference/http-headers/#cf-ipcountry)
   en Cloudflare. El país es una aproximación por IP, no una identidad.
2. Generar un valor aleatorio de 64 caracteres hexadecimales en minúsculas
   (`openssl rand -hex 32` localmente). Guardarlo en un gestor seguro y como
   variable sellada `GEO_ORIGIN_SECRET` en Railway. No subirlo al repo,
   pasarlo en argumentos, imprimir cabeceras ni usar `nginx -T` en producción.
3. Crear una [regla de transformación de solicitud](https://developers.cloudflare.com/rules/transform/request-header-modification/)
   para los hosts del sitio que apunten exclusivamente a este origen:
   **Set static** (sobrescribir, no añadir) `X-Origin-Verify` con el mismo
   valor en cada petición. Limitar acceso administrativo a las reglas;
   el valor es visible a quien pueda leerlas. No reenviarlo a terceros.
4. Omitir caché de Cloudflare para HTML (incluidas rutas sin extensión,
   raíz y errores); cachear solo recursos públicos compartidos. Purgar
   versiones previas antes de habilitar para no mezclar regiones.
5. En Railway establecer `GEO_ENABLED=true`, desplegar y comprobar desde
   Uruguay, exterior y URL directa al origen. Si falla el secreto, revisar
   ambos extremos: no desactivar la bandera salvo que se quiera volver a
   publicar todo. Rotar el secreto en ambos sistemas ante exposición.

## Pruebas locales

Desde la raíz con Docker activo: `sh tests/geo.sh`. Usa un secreto ficticio,
red aislada y una ruta temporal de diagnóstico solo en el contenedor de
pruebas. No requiere cambiar DNS ni infraestructura real.
