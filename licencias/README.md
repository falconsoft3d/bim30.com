# Licencias profesionales de BIM30

1. Copie `licencias.example.json` a `licencias.json` y escriba una entrada por
   licencia: `titular`, `empresa`, `puestos`, `caduca` (AAAA-MM-DD; vacío = sin
   caducidad) y lo que quiera guardar (email, notas, precio…). El `id` es
   opcional: si falta, se numeran BIM30-0001, BIM30-0002…
2. `npm run licencias` (o `node scripts/license.mjs json otra-ruta.json`):
   firma las que no tienen `clave` y escribe en el archivo su `id`, `emitida` y
   `clave`. Las que ya tienen clave no se cambian; solo se comprueba que valen.
   Deja una copia del archivo anterior en `licencias.json.bak`.
3. Envíe a cada cliente su `clave`: la pega en la app en Ayuda → Licencia….

`licencias.json` lleva datos de clientes: no va a git (`.gitignore`). La clave
privada que firma está en `~/.config/bim30/license-ed25519.pem`: haga una copia
de seguridad; sin ella no se pueden firmar más licencias.
