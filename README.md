# Fab Data

App móvil para llevar el registro de ventas, wishlists, cambios y estadísticas de tus listings de Fab.

## Cómo obtener la APK

1. Sube **todo el contenido de esta carpeta** a tu repositorio de GitHub (incluida la carpeta oculta `.github`).
2. En **Actions** espera a que termine *Compilar APK y publicar release* (5-8 minutos).
3. En **Releases** estará `FabData.apk`.

**Importante:** no borres `resources/debug.keystore` de tu repo. Es la firma que permite actualizar la app sin desinstalarla. Este zip no la incluye a propósito, así que al subirlo se conserva la tuya.

## Estructura

- `src/index.html` – toda la app. `src/native.js` – conexión con Android.
- `resources/` – iconos, pantalla de arranque y (en tu repo) la firma.
- `.github/workflows/build-apk.yml` – compila la APK y crea la release.
