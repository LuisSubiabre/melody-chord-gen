# MelodyChordGen

Generador de **melodías** y **progresiones de acordes** para Ableton Live 12 (Max for Live).
Escribe directamente en un clip MIDI, sigue la escala del proyecto y tiene estilos pensados para música electrónica oscura.

## Qué hace

- **Dos modos en un solo dispositivo:** `Melody` y `Chords`. Pon una instancia en cada pista.
- **Estilos:** Dark Techno, Ambient, Industrial, Acid, Melodic Techno.
- **Sigue la escala del proyecto:** con `Key = Follow Live` lee la tónica y la escala del set (Live 12), así todas las instancias quedan en la misma tonalidad. También puedes elegir tónica y escala a mano (10 escalas).
- **Melodía sobre acordes (opcional):** en modo Melody, el menú `Chords from` elige una pista de acordes. Los tiempos fuertes y las notas largas caen en notas del acorde, y los acordes fuera de la escala también funcionan.
- **Semilla visible:** cada resultado muestra su semilla (en la línea de estado y en el nombre del clip). `Use` la copia al campo `Seed` para reproducir el mismo resultado.
- **Vary:** cambios pequeños sobre el clip que ya existe (incluso editado a mano), sin sacar las notas de la escala ni cambiar la armonía de los acordes.
- **Mapeable:** los botones `Gen` y `Vary` son parámetros de Live (MIDI, teclado, Push).
- La pista elegida en `Chords from` se guarda con el set.

## Instalación

1. Descarga `MelodyChordGen.amxd` y `gen.js` y ponlos **en la misma carpeta**, por ejemplo en tu User Library: `Presets/MIDI Effects/Max MIDI Effect`.
2. Arrastra `MelodyChordGen` a una pista MIDI de Live (necesitas Max for Live, incluido en Live Suite).
3. La línea de estado de abajo debe decir `script OK`. Si dice `WAITING`, `gen.js` no está junto al `.amxd`.

Para tener un solo archivo, congela el dispositivo desde Max (ícono del lápiz, luego *Freeze Device*, y guarda): `gen.js` queda dentro del `.amxd`.

## Uso

El dispositivo escribe en **su propia pista**, en la **escena (fila) que tengas seleccionada** en la vista Session.

- **Acordes:** `Mode = Chords`, elige estilo y `Chord change` (por ejemplo `Every bar` para un acorde por compás) y pulsa `Generate`.
- **Melodía:** en otra pista, `Mode = Melody`, elige la pista de acordes en `Chords from` (o déjalo en `Off`) y pulsa `Generate`.
- `Density` define el ritmo (de notas sostenidas a stabs), `Complexity` cuántos acordes con 7ª, add9 o 9ª, y `Variation` cuánto cambia la frase al repetirse y cuánto cambia `Vary`.

## Desarrollo

```
npm test        # pruebas del motor y del flujo completo con una API de Live simulada
npm run build   # regenera MelodyChordGen.amxd y .maxpat desde build_device.py
```

- `gen.js`: todo el motor, en ES5 para el objeto `[js]` de Max.
- `build_device.py`: genera el parche (interfaz y conexiones) y lo empaqueta como `.amxd`.
- `tests/`: pruebas en Node. Verifican que las notas queden en la escala, que no haya solapes, que la misma semilla dé el mismo resultado, que Vary conserve la armonía y que el flujo completo funcione contra una API de Live simulada.

## Estado

Las versiones anteriores (melodía y acordes por separado) se probaron en Live 12 Suite. Esta versión unificada, con `Vary`, `Use` y el guardado de la pista de acordes, está cubierta por las pruebas con la API simulada, pero aún no está probada en un Live real. Si algo falla, la línea de estado muestra el motivo.

## Licencia

MIT
