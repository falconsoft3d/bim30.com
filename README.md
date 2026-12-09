# bim30.com

La web de **BIM30**, presupuestos y programación de obra para macOS y Windows
(hecha con DMarlon Studio). Next.js 16 con Tailwind 4; español en `/` e inglés
en `/en`.

- Textos: `lib/content.ts` (los dos idiomas, con la versión y las novedades de cada una).
- Licencias profesionales: `licencias/README.md` (`npm run licencias` firma las de un JSON).
- Descargas: la release `demos` de github.com/falconsoft3d/dmarlonstudio.com
  (`cpp_budget-macOS.zip` y `cpp_budget-Windows.zip`).
- Capturas en `public/shots/<idioma>` y manuales en `public/manual`: salen de
  la landing de DMarlon Studio (`landing/public/demos/<idioma>/cpp_budget-*.jpg`
  y `landing/public/docs/apps/cpp_budget-<idioma>.pdf`). Con cada versión de la
  app, copiarlos de nuevo y subir `VERSION` en `lib/content.ts`.

```sh
npm install
npm run dev
npm run build
```
