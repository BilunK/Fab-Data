# Fab Data

App móvil para llevar el registro de ventas, wishlists, cambios y estadísticas de tus listings de Fab.

## Cómo obtener la APK

1. Crea un repositorio nuevo en GitHub y sube **todo el contenido de esta carpeta** (incluida la carpeta oculta `.github`).
2. Entra en la pestaña **Actions** y espera a que termine el workflow *Compilar APK y publicar release* (unos 5-8 minutos).
3. Ve a **Releases** (columna derecha del repositorio): ahí estará `FabData.apk`. Descárgala desde el móvil e instálala (hay que permitir "instalar apps desconocidas" para el navegador).

Cada vez que subas un cambio a `main` se genera una release nueva (`v1.0.1`, `v1.0.2`…) que se instala encima de la anterior sin perder datos.
Si el workflow falla al publicar, en *Settings → Actions → General → Workflow permissions* marca **Read and write permissions**.

## Estructura

- `src/index.html` – toda la app (HTML + CSS + JS). Es lo que editarás para retocar cosas.
- `src/native.js` – conexión con Android (abrir enlaces, exportar archivo, botón atrás, barra de estado).
- `resources/` – icono, pantalla de arranque y la clave de firma (`debug.keystore`). No la borres: es la que permite actualizar la app sin desinstalarla.
- `.github/workflows/build-apk.yml` – compila la APK y crea la release.

## Probar en el navegador

```
npm install
npm run build:web
```
y abre `www/index.html` (o `src/index.html` directamente, sin funciones nativas).
