// Puente con las funciones nativas de Android (Capacitor).
// En el navegador normal no hace nada: index.html usa sus alternativas web.
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { AppLauncher } from '@capacitor/app-launcher';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { StatusBar, Style } from '@capacitor/status-bar';

const on = Capacitor.isNativePlatform();

window.Native = {
  on,
  // Abre un enlace en el navegador predeterminado del móvil
  open: (url) => AppLauncher.openUrl({ url }),
  // Guarda el texto en un archivo y abre el menú de compartir/guardar
  async save(name, text) {
    const r = await Filesystem.writeFile({
      path: name,
      data: text,
      directory: Directory.Cache,
      encoding: Encoding.UTF8,
    });
    await Share.share({ title: name, url: r.uri, dialogTitle: 'Guardar copia de seguridad' });
  },
  // Barra de estado acorde al tema
  theme(dark, color) {
    StatusBar.setStyle({ style: dark ? Style.Dark : Style.Light }).catch(() => {});
    StatusBar.setBackgroundColor({ color }).catch(() => {});
  },
  exit: () => App.exitApp(),
};

if (on) {
  App.addListener('backButton', () => (window.onBack ? window.onBack() : App.exitApp()));
}
