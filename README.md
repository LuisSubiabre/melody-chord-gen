# MelodyChordGen

**Español** · [English](#english)

![MelodyChordGen en Ableton Live](docs/screenshot.png)

Melody and chord generator for Ableton Live 12 (Max for Live) · Generador de melodías y acordes para Ableton Live 12 (Max for Live)

## Español

Generador de **melodías** y **progresiones de acordes** para Ableton Live 12 (Max for Live). Escribe directamente en un clip MIDI, sigue la escala del proyecto y tiene estilos pensados para música electrónica oscura.

### Qué hace

- **Dos modos en un solo dispositivo:** `Melody` y `Chords`. Pon una instancia en cada pista.
- **Estilos:** Dark Techno, Ambient, Industrial, Acid, Melodic Techno.
- **Sigue la escala del proyecto:** con `Key = Follow Live` lee la tónica y la escala del set (Live 12), así todas las instancias quedan en la misma tonalidad. También puedes elegir tónica y escala a mano (10 escalas).
- **Melodía sobre acordes (opcional):** en modo Melody, el menú `Chords from` elige una pista de acordes. Los tiempos fuertes y las notas largas caen en notas del acorde, y los acordes fuera de la escala también funcionan.
- **Semilla visible:** cada resultado muestra su semilla (en la línea de estado y en el nombre del clip). `Use` la copia al campo `Seed` para reproducir el mismo resultado.
- **Vary:** cambios pequeños sobre el clip que ya existe (incluso editado a mano), sin sacar las notas de la escala ni cambiar la armonía de los acordes.
- **Mapeable:** los botones `Gen` y `Vary` (los dos círculos a la derecha) son parámetros de Live: se pueden mapear a MIDI, teclado o Push.
- La pista elegida en `Chords from` se guarda con el set.

### Instalación

1. Descarga `MelodyChordGen.amxd` y `gen.js` y ponlos **en la misma carpeta**, por ejemplo en tu User Library: `Presets/MIDI Effects/Max MIDI Effect`.
2. Arrastra `MelodyChordGen` a una pista MIDI de Live (necesitas Max for Live, incluido en Live Suite).
3. La línea de estado de abajo debe decir `script OK`. Si dice `WAITING`, `gen.js` no está junto al `.amxd`.

Para tener un solo archivo, congela el dispositivo desde Max (ícono del lápiz, luego *Freeze Device*, y guarda): `gen.js` queda dentro del `.amxd`.

### Cómo se usa

El dispositivo escribe en **su propia pista**, en la **escena (fila) que tengas seleccionada** en la vista Session.

**Receta rápida (acordes + melodía):**

1. En la pista de acordes: `Mode = Chords`, elige un estilo y, en `Chord change`, `Every bar` para un acorde por compás. Selecciona una fila vacía y pulsa `Generate`.
2. En otra pista: `Mode = Melody`, y en `Chords from` elige la pista de acordes (↻ actualiza la lista de pistas). Selecciona la misma fila y pulsa `Generate`.
3. Si te gusta el resultado, pulsa `Use` para guardar su semilla en `Seed`. Si quieres una variación, pulsa `Vary`.

**Controles:**

| Control | Qué hace |
|---|---|
| `Mode` | `Melody` genera una melodía; `Chords` genera una progresión. |
| `Style` | Dark Techno, Ambient, Industrial, Acid o Melodic Techno. |
| `Key` / `Scale` | `Follow Live` usa la escala del proyecto; si no, eliges tónica y escala. |
| `Bars` | Largo del clip en compases (1 a 16). |
| `Octave` | Registro de las notas (igual en ambos modos). |
| `Seed` / `Use` | `0` = resultado nuevo cada vez. Con un número fijo y los mismos ajustes se repite el mismo resultado. `Use` copia la última semilla usada. |
| `Chords from` | (Melody) pista de acordes a seguir, u `Off` para usar solo la escala. |
| `Chord change` | (Chords) cada cuánto cambia el acorde: `Auto (style)`, cada 4 compases, cada 2, cada compás o 2 por compás. |
| `Density` | Cuántas notas toca: de notas sostenidas a ritmos con stabs. |
| `Variation` | Cuánto cambia la frase al repetirse, y cuánto cambia `Vary`. |
| `Complexity` | (Chords) cuántos acordes con 7ª, add9 o 9ª. |
| `Generate` | Escribe un clip nuevo (reemplaza el que haya en esa fila). |
| `Vary` | Modifica un poco el clip existente. |

La línea de estado de abajo muestra qué pasó (`OK seed ...`) o el motivo de un error.

---

## English

A **melody** and **chord progression** generator for Ableton Live 12 (Max for Live). It writes straight into a MIDI clip, follows the project's scale, and ships with styles aimed at dark electronic music.

### What it does

- **Two modes in one device:** `Melody` and `Chords`. Put one instance on each track.
- **Styles:** Dark Techno, Ambient, Industrial, Acid, Melodic Techno.
- **Follows the project scale:** with `Key = Follow Live` it reads the Live Set's root and scale (Live 12), so every instance stays in the same key. You can also pick root and scale by hand (10 scales).
- **Melody over chords (optional):** in Melody mode, the `Chords from` menu picks a chord track. Strong beats and long notes land on chord tones, and chords outside the scale work too.
- **Visible seed:** every result shows its seed (in the status line and in the clip name). `Use` copies it into the `Seed` field to reproduce the same result.
- **Vary:** small changes to the clip already in the slot (even if you edited it by hand), without leaving the scale or changing the chords' harmony.
- **Mappable:** the `Gen` and `Vary` buttons (the two circles on the right) are Live parameters: map them to MIDI, keyboard or Push.
- The track chosen in `Chords from` is saved with the Live Set.

### Install

1. Download `MelodyChordGen.amxd` and `gen.js` and put them **in the same folder**, for example in your User Library: `Presets/MIDI Effects/Max MIDI Effect`.
2. Drag `MelodyChordGen` onto a MIDI track in Live (you need Max for Live, included in Live Suite).
3. The status line at the bottom should read `script OK`. If it reads `WAITING`, `gen.js` is not next to the `.amxd`.

For a single file, freeze the device from Max (pencil icon, then *Freeze Device*, then save): `gen.js` ends up inside the `.amxd`.

### How to use

The device writes to **its own track**, in the **scene (row) you have selected** in Session view.

**Quick recipe (chords + melody):**

1. On the chord track: `Mode = Chords`, pick a style and, in `Chord change`, `Every bar` for one chord per bar. Select an empty row and press `Generate`.
2. On another track: `Mode = Melody`, and in `Chords from` pick the chord track (↻ refreshes the track list). Select the same row and press `Generate`.
3. If you like the result, press `Use` to store its seed in `Seed`. For a variation, press `Vary`.

**Controls:**

| Control | What it does |
|---|---|
| `Mode` | `Melody` generates a melody; `Chords` generates a progression. |
| `Style` | Dark Techno, Ambient, Industrial, Acid or Melodic Techno. |
| `Key` / `Scale` | `Follow Live` uses the project's scale; otherwise you pick root and scale. |
| `Bars` | Clip length in bars (1 to 16). |
| `Octave` | Register of the notes (same in both modes). |
| `Seed` / `Use` | `0` = a new result each time. A fixed number with the same settings repeats the same result. `Use` copies the last seed used. |
| `Chords from` | (Melody) chord track to follow, or `Off` to use the scale only. |
| `Chord change` | (Chords) how often the chord changes: `Auto (style)`, every 4 bars, every 2, every bar, or 2 per bar. |
| `Density` | How many notes it plays: from sustained notes to stab rhythms. |
| `Variation` | How much the phrase changes when it repeats, and how much `Vary` changes. |
| `Complexity` | (Chords) how many 7th, add9 or 9th chords. |
| `Generate` | Writes a new clip (replaces whatever is in that row). |
| `Vary` | Slightly modifies the existing clip. |

The status line at the bottom shows what happened (`OK seed ...`) or the reason for an error.

---

## Desarrollo / Development

```
npm test        # engine tests + full flow against a simulated Live API
npm run build   # regenerate MelodyChordGen.amxd and .maxpat from build_device.py
```

- `gen.js`: the whole engine, in ES5 for Max's `[js]` object.
- `build_device.py`: builds the patch (UI and wiring) and packs it as `.amxd`.
- `tests/`: Node tests. They check that notes stay in the scale, that there are no overlaps, that the same seed gives the same result, that Vary keeps the harmony, and that the full flow works against a simulated Live API.

## Estado / Status

**ES:** las versiones anteriores (melodía y acordes por separado) se probaron en Live 12 Suite. Esta versión unificada, con `Vary`, `Use` y el guardado de la pista de acordes, está cubierta por las pruebas con la API simulada, pero aún no está probada en un Live real. Si algo falla, la línea de estado muestra el motivo.

**EN:** the earlier versions (melody and chords as separate devices) were tested in Live 12 Suite. This merged version, with `Vary`, `Use` and the saved chord track, is covered by tests against a simulated Live API but has not yet been tested in a real Live. If something fails, the status line shows the reason.

## Licencia / License

MIT
