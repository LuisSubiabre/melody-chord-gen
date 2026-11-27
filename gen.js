// gen.js - MelodyChordGen for Max for Live (classic [js] object, ES5)
// One device, two modes: Melody (optionally following a chord track) and Chords.
// Follows the Live Set's key/scale (Live 12) and writes into this device's own track, in the selected scene.

inlets = 1;
outlets = 4;    // 0: status comment, 1: chord-track umenu, 2: Seed numbox (Use button), 3: pattr (saved chord track)


// ---------------------------------------------------------------- scales
var SCALES = [
    { name: "Minor",           iv: [0, 2, 3, 5, 7, 8, 10] },
    { name: "Phrygian",        iv: [0, 1, 3, 5, 7, 8, 10] },
    { name: "Dorian",          iv: [0, 2, 3, 5, 7, 9, 10] },
    { name: "Harmonic Minor",  iv: [0, 2, 3, 5, 7, 8, 11] },
    { name: "Locrian",         iv: [0, 1, 3, 5, 6, 8, 10] },
    { name: "Phrygian Dom.",   iv: [0, 1, 4, 5, 7, 8, 10] },
    { name: "Major",           iv: [0, 2, 4, 5, 7, 9, 11] },
    { name: "Lydian",          iv: [0, 2, 4, 6, 7, 9, 11] },
    { name: "Mixolydian",      iv: [0, 2, 4, 5, 7, 9, 10] },
    { name: "Minor Pentatonic",iv: [0, 3, 5, 7, 10] }
];


// ---------------------------------------------------------------- melody styles
// prob: chance of a note starting on each 16th step (scaled by density)
// durs: [length in 16th steps, weight]
// w: weight per semitone distance from the root (def = everything else)
// step: weights for [repeat, +-1 degree, +-2 degrees, leap of 3-5 degrees]
var STYLES = [
    {
        name: "Dark Techno",
        prob: [0.95,0.15,0.45,0.10, 0.35,0.10,0.55,0.20, 0.65,0.10,0.45,0.15, 0.30,0.10,0.55,0.40],
        durs: [[1,5],[2,3],[3,1]],
        gate: 0.9, overlap: false, octShift: 0, span: 2,
        w: { 0:5, 7:3, 1:2.5, 3:2, 10:1.5, 6:1.2, def:1 },
        step: [0.35, 0.40, 0.15, 0.10],
        octJump: 0.04, tension: 0.0, chord: 0.0,
        motifBars: 2, anchor: 0.9,
        vel: [88, 112], accentEvery: 4, accentProb: 0.0
    },
    {
        name: "Ambient",
        prob: [0.70,0,0,0, 0.12,0,0,0, 0.40,0,0,0, 0.12,0,0,0],
        durs: [[8,3],[12,2],[16,2],[4,1]],
        gate: 1.0, overlap: true, octShift: 1, span: 3,
        w: { 0:3, 7:3, 4:3, 3:3, 2:2, 11:2, 10:2, def:1 },
        step: [0.10, 0.30, 0.25, 0.35],
        octJump: 0.05, tension: 0.0, chord: 0.35,
        motifBars: 4, anchor: 0.6,
        vel: [50, 78], accentEvery: 0, accentProb: 0.1
    },
    {
        name: "Industrial",
        prob: [0.95,0,0.40,0, 0,0.50,0,0.35, 0.80,0,0,0.45, 0,0.30,0.50,0],
        durs: [[1,6],[2,2]],
        gate: 0.55, overlap: false, octShift: 0, span: 2,
        w: { 0:5, 1:3, 6:3, 7:1.5, def:0.8 },
        step: [0.50, 0.20, 0.05, 0.25],
        octJump: 0.08, tension: 0.12, chord: 0.0,
        motifBars: 1, anchor: 0.95,
        vel: [100, 127], accentEvery: 4, accentProb: 0.0
    },
    {
        name: "Acid",
        prob: [0.90,0.60,0.80,0.55, 0.85,0.60,0.80,0.55, 0.90,0.60,0.80,0.55, 0.85,0.60,0.80,0.65],
        durs: [[1,6],[2,2],[3,1]],
        gate: 0.75, overlap: false, octShift: 0, span: 2,
        w: { 0:5, 7:2, 3:2, 4:2, 10:2, 1:1.5, def:1 },
        step: [0.20, 0.40, 0.25, 0.15],
        octJump: 0.15, tension: 0.0, chord: 0.0,
        motifBars: 1, anchor: 0.8,
        vel: [80, 120], accentEvery: 0, accentProb: 0.3
    },
    {
        name: "Melodic Techno",
        prob: [0.90,0.10,0.55,0.15, 0.60,0.10,0.55,0.20, 0.80,0.10,0.50,0.15, 0.55,0.10,0.60,0.30],
        durs: [[2,3],[3,2],[4,2],[6,1]],
        gate: 0.95, overlap: false, octShift: 1, span: 2,
        w: { 0:4, 7:3, 3:3, 4:3, 10:2, 2:2, def:1 },
        step: [0.15, 0.50, 0.25, 0.10],
        octJump: 0.03, tension: 0.0, chord: 0.0,
        motifBars: 2, anchor: 0.8,
        vel: [78, 105], accentEvery: 4, accentProb: 0.0
    }
];


// ---------------------------------------------------------------- chord types
// steps: stacked scale steps from the chord root; semis: fixed semitones (needs a perfect 5th in the scale)
// ext: counts as an "extended" colour, scaled by the Complexity knob
// Each tone lists acceptable semitone distances from the chord root, in order of preference;
// the first one that belongs to the scale is used (works for any scale, including pentatonic).
var T3 = [3, 4], T5 = [7, 6], T7 = [10, 11], T9 = [14, 13];
var TYPES = {
    triad:   { tones: [T3, T5] },
    power:   { tones: [[7]], needP5: true },
    sus2:    { tones: [[2], [7]], needP5: true, need: 1 },
    sus4:    { tones: [[5], [7]], needP5: true, need: 1 },
    seventh: { tones: [T3, T5, T7], ext: true },
    add9:    { tones: [T3, T5, T9], ext: true },
    ninth:   { tones: [T3, T5, T7, T9], ext: true },
    cluster: { semis: [0, 1, 7], ext: true, needP5: true }   // industrial: root + chromatic b2 + 5th
};

// ---------------------------------------------------------------- chord styles
// rate: chords per bar (Auto). deg: weights per scale degree (0 = i ... 6 = VII).
// cadence: degrees preferred for the last chord of the phrase (leads back to i when looping).
// patterns: rhythms per bar, sparse -> busy, picked by Density. "hold" = one sustained note per chord.
var CSTYLES = [
    {
        name: "Dark Techno", rate: 0.5,
        deg: { 0: 6, 5: 3, 6: 3, 3: 2.5, 1: 1.5, 4: 1.5 }, cadence: [6, 5, 4], repeat: 0.3,
        types: [["triad", 4], ["power", 2], ["sus4", 1.5], ["sus2", 1], ["seventh", 1.2]],
        patterns: ["hold", [[0, 6], [8, 6]], [[2, 1], [6, 1], [10, 1], [14, 1]], [[0, 1], [3, 1], [6, 1], [10, 1], [12, 1], [14, 1]]],
        octShift: -1, bass: true, inversions: true, spread: 0, legato: 0, gate: 0.9, vel: [82, 102]
    },
    {
        name: "Ambient", rate: 0.25,
        deg: { 0: 4, 5: 3, 3: 3, 2: 3, 6: 2, 1: 2, 4: 1.5 }, cadence: [3, 5, 6], repeat: 0.1,
        types: [["add9", 3], ["sus2", 3], ["seventh", 2], ["ninth", 2], ["triad", 1.5]],
        patterns: ["hold", "hold", [[0, 12], [12, 4]], [[0, 8], [8, 8]]],
        octShift: 0, bass: true, inversions: true, spread: 0.7, legato: 0.5, gate: 1.0, vel: [55, 75]
    },
    {
        name: "Industrial", rate: 1,
        deg: { 0: 6, 1: 3, 5: 2, 6: 2, 3: 1.5, 4: 1 }, cadence: [1, 6], repeat: 0.5,
        types: [["power", 5], ["cluster", 2], ["triad", 1], ["sus4", 1]],
        patterns: [[[0, 2], [8, 2]], [[0, 1], [3, 1], [6, 2], [10, 1], [13, 1]], [[0, 1], [2, 1], [3, 1], [6, 1], [8, 1], [11, 1], [14, 1]]],
        octShift: -1, bass: false, inversions: false, spread: 0, legato: 0, gate: 0.6, vel: [100, 124]
    },
    {
        name: "Acid", rate: 1,
        deg: { 0: 6, 6: 3, 5: 2, 3: 2, 1: 1.5 }, cadence: [6, 3], repeat: 0.4,
        types: [["triad", 3], ["seventh", 3], ["sus4", 1], ["power", 1]],
        patterns: [[[0, 1], [6, 1], [10, 1]], [[0, 1], [3, 1], [6, 1], [8, 1], [11, 1], [14, 1]], [[0, 1], [2, 1], [3, 1], [6, 1], [7, 1], [10, 1], [12, 1], [14, 1]]],
        octShift: 0, bass: false, inversions: true, spread: 0, legato: 0, gate: 0.7, vel: [85, 118]
    },
    {
        name: "Melodic Techno", rate: 1,
        deg: { 0: 4, 5: 4, 2: 3, 6: 3, 3: 3, 4: 1.5 }, cadence: [6, 4, 3], repeat: 0.1,
        types: [["triad", 3], ["seventh", 3], ["add9", 2], ["sus2", 1.5]],
        patterns: ["hold", [[0, 3], [3, 3], [6, 2], [8, 3], [11, 3], [14, 2]], [[0, 2], [2, 2], [4, 2], [6, 2], [8, 2], [10, 2], [12, 2], [14, 2]]],
        octShift: 0, bass: true, inversions: true, spread: 0.3, legato: 0, gate: 0.85, vel: [75, 100]
    }
];
var RATES = [0, 0.25, 0.5, 1, 2];   // 0 = Auto (style), then 1 chord per 4 bars / 2 bars / bar / half bar


// ---------------------------------------------------------------- state
var MODE_MELODY = 0, MODE_CHORDS = 1;
var P = { mode: 0, style: 0, key: 0, scale: 0, bars: 4, density: 0.4, variation: 0.3, complexity: 0.4,
          rate: 0, octave: 3, seed: 0 };
var lastSeed = 0;          // seed actually used by the last Generate (shown, and copied by "Use")
var chordTracks = [];      // [{id, name, bare}] - MIDI tracks offered in the Chords menu
var chordTrackId = 0;      // 0 = Off (no chord following)
var savedChordName = "";   // restored from the Live Set (pattr), matched on the next refresh

// ---------------------------------------------------------------- inlet messages
function mode(v)       { P.mode = clampInt(v, 0, 1); status(P.mode === MODE_MELODY ? "mode: Melody" : "mode: Chords"); }
function style(v)      { P.style = clampInt(v, 0, STYLES.length - 1); }
function key(v)        { P.key = clampInt(v, 0, 12); }              // 0 = follow Live, 1..12 = C..B
function scale(v)      { P.scale = clampInt(v, 0, SCALES.length - 1); }
function bars(v)       { P.bars = clampInt(v, 1, 16); }
function density(v)    { P.density = clamp(v / 100, 0, 1); }
function variation(v)  { P.variation = clamp(v / 100, 0, 1); }
function complexity(v) { P.complexity = clamp(v / 100, 0, 1); }
function rate(v)       { P.rate = clampInt(v, 0, RATES.length - 1); }
function octave(v)     { P.octave = clampInt(v, 1, 6); }
function seed(v)       { P.seed = clampInt(v, 0, 999999); }         // 0 = new random result each time

function status(txt) { try { outlet(0, "set", txt); } catch (e) {} }
function bang() { generate(); }
function ping() { status("script OK - select a scene (row), then Generate"); }

// "Use": copy the last seed into the Seed box so the result can be reproduced / tweaked
function useseed() {
    if (!lastSeed) { status("generate something first"); return; }
    outlet(2, lastSeed);
    status("Seed set to " + lastSeed);
}

// saved chord track name coming back from the Live Set
function restorechord() {
    var a = arrayfromargs(arguments).join(" ");
    savedChordName = (a === "-" || a === "0") ? "" : a;
    if (chordTracks.length) refresh();
}


// ---------------------------------------------------------------- chord track menu
function refresh() {
    try {
        var song = new LiveAPI("live_set");
        var n = song.getcount("tracks");
        chordTracks = [];
        for (var i = 0; i < n; i++) {
            var t = new LiveAPI("live_set tracks " + i);
            if (t.get("has_midi_input")[0] != 1) continue;
            var bare = joinName(t.get("name"));
            chordTracks.push({ id: Number(t.id), name: (i + 1) + " " + bare, bare: bare });
        }
    } catch (e) { post("gen: could not list tracks (" + e + ")\n"); }
    outlet(1, "clear");
    outlet(1, "append", "Off");
    var sel = 0;
    for (var k = 0; k < chordTracks.length; k++) {
        outlet(1, "append", chordTracks[k].name);
        if (chordTracks[k].id === chordTrackId) sel = k + 1;
    }
    if (sel === 0 && savedChordName) {         // set just loaded: find the saved track by name
        for (k = 0; k < chordTracks.length; k++) {
            if (chordTracks[k].bare === savedChordName) { sel = k + 1; chordTrackId = chordTracks[k].id; break; }
        }
    }
    if (sel === 0) chordTrackId = 0;          // previously chosen track was deleted
    outlet(1, "set", sel);
}

function chordtrack(i) {
    i = Math.round(Number(i));
    chordTrackId = (i >= 1 && i <= chordTracks.length) ? chordTracks[i - 1].id : 0;
    savedChordName = chordTrackId ? chordTracks[i - 1].bare : "";
    outlet(3, "set", savedChordName || "-");   // stored with the Live Set
    status(chordTrackId ? "chords from: " + chordTracks[i - 1].name : "chords: Off (scale only)");
}

// Reads the chord track and returns one entry per beat of the melody: {pcs:[...], name} or null.
function readChords(totalBeats) {
    if (!chordTrackId) return null;
    var track = new LiveAPI("id " + chordTrackId);
    if (Number(track.id) === 0) { chordTrackId = 0; throw "chord track no longer exists - press refresh"; }
    var tgt = targetSlot();
    if (Number(new LiveAPI(tgt.track).id) === chordTrackId) throw "the Chords menu points to this same track - choose the track that has the chords";

    // which clip: same scene as the target slot, else the playing clip, else the first clip
    var nSlots = track.getcount("clip_slots");
    var order = [];
    order.push(tgt.scene);
    var playing = Number(track.get("playing_slot_index")[0]);
    if (playing >= 0) order.push(playing);
    for (var s = 0; s < nSlots; s++) order.push(s);
    var clip = null, tPath = "live_set tracks " + trackIndexOf(track);
    for (var o = 0; o < order.length; o++) {
        if (order[o] >= nSlots) continue;
        var slot = new LiveAPI(tPath + " clip_slots " + order[o]);
        if (slot.get("has_clip")[0] == 1) {
            clip = new LiveAPI(tPath + " clip_slots " + order[o] + " clip");
            break;
        }
    }
    if (!clip) throw "the chord track has no clips in Session view";

    var ls = Number(clip.get("loop_start")[0]);
    var le = Number(clip.get("loop_end")[0]);
    var L = Math.max(0.25, le - ls);
    var raw = clip.call("get_notes_extended", 0, 128, ls, L);
    var notes = (typeof raw === "string" ? JSON.parse(raw) : JSON.parse(String(raw))).notes || [];
    return chordsPerBeat(notes, ls, L, totalBeats);
}

function trackIndexOf(track) {
    var p = String(track.unquotedpath || track.path).replace(/"/g, "");
    var m = p.match(/tracks (\d+)/);
    if (!m) throw "chord track must be a regular track";
    return Number(m[1]);
}

// pure helper (tested in Node): notes of a looping chord clip -> chord per melody beat
function chordsPerBeat(notes, loopStart, loopLen, totalBeats) {
    var out = [], prev = null, b, i;
    for (b = 0; b < totalBeats; b++) {
        var t0 = loopStart + (b % loopLen);              // the chord clip loops under the melody
        var t1 = t0 + 1;
        var w = {}, bassP = 999, maxW = 0, any = false;
        for (i = 0; i < notes.length; i++) {
            var n = notes[i];
            if (n.mute) continue;
            var ov = Math.min(t1, n.start_time + n.duration) - Math.max(t0, n.start_time);
            if (ov <= 0.01) continue;
            any = true;
            var pc = n.pitch % 12;
            w[pc] = (w[pc] || 0) + ov;
            if (w[pc] > maxW) maxW = w[pc];
            if (n.pitch < bassP) bassP = n.pitch;
        }
        if (!any) { out.push(prev); continue; }           // rest: keep the last chord ringing
        var pcs = [];
        for (var k in w) if (w[k] >= maxW * 0.25) pcs.push(Number(k));
        pcs.sort(function (a, c) { return a - c; });
        prev = { pcs: pcs, bass: bassP % 12, name: chordName(pcs, bassP % 12) };
        out.push(prev);
    }
    // leading rests take the first chord found
    var first = null;
    for (b = 0; b < out.length; b++) if (out[b]) { first = out[b]; break; }
    for (b = 0; b < out.length && !out[b]; b++) out[b] = first;
    return first ? out : null;
}

var CHORD_TYPES = [
    { s: "",     iv: [0, 4, 7] }, { s: "m",    iv: [0, 3, 7] }, { s: "dim", iv: [0, 3, 6] },
    { s: "aug",  iv: [0, 4, 8] }, { s: "sus4", iv: [0, 5, 7] }, { s: "sus2", iv: [0, 2, 7] },
    { s: "5",    iv: [0, 7] }
];
function chordName(pcs, bass) {
    var best = null, bestScore = -1;
    for (var r = 0; r < pcs.length; r++) {
        for (var t = 0; t < CHORD_TYPES.length; t++) {
            var ok = true, iv = CHORD_TYPES[t].iv;
            for (var j = 0; j < iv.length; j++) if (pcs.indexOf((pcs[r] + iv[j]) % 12) < 0) { ok = false; break; }
            if (!ok) continue;
            var score = iv.length * 10 + (pcs[r] === bass ? 5 : 0);
            if (score > bestScore) { bestScore = score; best = noteName(pcs[r]) + CHORD_TYPES[t].s; }
        }
    }
    return best || (noteName(bass) + "?");
}

function chordSummary(ch, bars) {
    var names = [];
    for (var b = 0; b < bars; b++) {
        var c = ch[b * 4];
        names.push(c ? c.name : "-");
    }
    return names.join(" ");
}

function joinName(v) {
    if (v === undefined || v === null) return "";
    if (typeof v === "string") return v.replace(/"/g, "");
    var a = [];
    for (var i = 0; i < v.length; i++) a.push(String(v[i]));
    return a.join(" ").replace(/"/g, "");
}



// ---------------------------------------------------------------- generate / vary
function generate() {
    status("generating...");
    try {
        var sc = getScale();
        var s = P.seed > 0 ? P.seed : Math.floor(Math.random() * 999998) + 1;
        lastSeed = s;
        var label, notes, extra = "";
        if (P.mode === MODE_CHORDS) {
            var res = composeChords({
                root: sc.root, intervals: sc.iv, style: P.style, bars: P.bars, rate: RATES[P.rate],
                density: P.density, complexity: P.complexity, variation: P.variation, octave: P.octave, seed: s
            });
            notes = res.notes;
            label = res.names.join(" ");
            extra = label;
        } else {
            var chords = readChords(P.bars * 4);
            notes = composeMelody({
                root: sc.root, intervals: sc.iv, style: P.style, bars: P.bars,
                density: P.density, variation: P.variation, octave: P.octave - 1, seed: s, chords: chords
            });
            label = STYLES[P.style].name + " " + noteName(sc.root) + " " + sc.name;
            extra = chords ? "over " + chordSummary(chords, Math.min(P.bars, 4)) : label;
        }
        writeClip(notes, P.bars * 4, label + " | seed " + s);
        post("gen: " + (P.mode ? "chords " : "melody ") + label + " | seed " + s + "\n");
        var msg = "OK seed " + s + ": " + extra;
        status(msg.length > 70 ? msg.slice(0, 68) + "..." : msg);
    } catch (e) {
        error("gen: " + e + "\n");
        status("ERROR: " + e);
    }
}

// Vary: small changes to the clip already in the target slot (also works on hand-edited clips)
function vary() {
    status("varying...");
    try {
        var tgt = targetSlot();
        var slot = new LiveAPI(tgt.slot);
        if (slot.get("has_clip")[0] != 1) throw "no clip to vary in this scene - press Generate first";
        var clip = new LiveAPI(tgt.slot + " clip");
        var len = Number(clip.get("loop_end")[0]);
        var raw = clip.call("get_notes_extended", 0, 128, 0, len);
        var notes = JSON.parse(String(raw)).notes || [];
        if (!notes.length) throw "the clip is empty";
        var sc = getScale();
        var amount = Math.max(0.15, P.variation);
        var rnd = makeRng(Math.floor(Math.random() * 999998) + 1);
        var out;
        if (P.mode === MODE_CHORDS) out = varyChords(notes, amount, rnd);
        else {
            var chords = null;
            try { chords = readChords(Math.ceil(len)); } catch (e2) { chords = null; }
            out = varyMelody(notes, sc, amount, rnd, len, chords);
        }
        var ids = [];
        for (var i = 0; i < notes.length; i++) if (notes[i].note_id !== undefined) ids.push(notes[i].note_id);
        clip.call("remove_notes_extended", 0, 128, 0, len);
        clip.call("add_new_notes", JSON.stringify({ notes: out.notes }));
        status("varied: " + out.changed + " of " + notes.length + " notes changed");
    } catch (e) {
        error("gen: " + e + "\n");
        status("ERROR: " + e);
    }
}

function cleanNote(n) {
    return { pitch: n.pitch, start_time: n.start_time, duration: n.duration, velocity: n.velocity, mute: n.mute ? 1 : 0 };
}

// pure (tested in Node)
function varyMelody(notes, sc, amount, rnd, lengthBeats, chords) {
    var ivs = uniqueSorted(sc.iv), out = [], changed = 0, i;
    var pcsOk = {};
    for (i = 0; i < ivs.length; i++) pcsOk[(sc.root + ivs[i]) % 12] = 1;
    function stepScale(p, dir) {
        for (var d = 1; d <= 3; d++) { var q = p + dir * d; if (q >= 0 && q <= 127 && pcsOk[q % 12]) return q; }
        return p;
    }
    var sorted = notes.slice().sort(function (a, b) { return a.start_time - b.start_time; });
    for (i = 0; i < sorted.length; i++) {
        var n = cleanNote(sorted[i]);
        var onOne = Math.abs(n.start_time % 4) < 0.01;
        var r = rnd();
        if (r < amount * 0.35) {                                   // move by a scale step
            var np = stepScale(n.pitch, rnd() < 0.5 ? 1 : -1);
            if (chords) {
                var ch = chords[Math.min(chords.length - 1, Math.floor(n.start_time))];
                var strong = Math.abs(n.start_time % 2) < 0.01;
                if (ch && strong) {
                    var set = {}; for (var k = 0; k < ch.pcs.length; k++) set[ch.pcs[k]] = 1;
                    if (!set[np % 12]) np = snapTo(np, set, n.pitch, 0, 127);
                }
            }
            if (np !== n.pitch) { n.pitch = np; changed++; }
        } else if (r < amount * 0.5 && !onOne) {                  // drop
            changed++; continue;
        } else if (r < amount * 0.62 && n.duration >= 0.5) {      // split into two
            var half = Math.round(n.duration / 2 * 4) / 4;
            var b2 = cleanNote(n);
            n.duration = half * 0.9;
            b2.start_time = n.start_time + half;
            b2.duration = Math.max(0.0625, (sorted[i].duration - half));
            b2.pitch = stepScale(n.pitch, rnd() < 0.5 ? 1 : -1);
            out.push(n); out.push(b2); changed++; continue;
        } else if (r < amount * 0.8) {                             // accent / soften
            n.velocity = clampInt(n.velocity + Math.round((rnd() - 0.5) * 40), 1, 127); changed++;
        }
        out.push(n);
    }
    return { notes: out, changed: changed };
}

function varyChords(notes, amount, rnd) {
    var groups = {}, keys = [], i, changed = 0, out = [];
    for (i = 0; i < notes.length; i++) {
        var k = notes[i].start_time.toFixed(3);
        if (!groups[k]) { groups[k] = []; keys.push(k); }
        groups[k].push(cleanNote(notes[i]));
    }
    // vary per chord (same pitches = same chord), so stabs of one chord stay consistent
    var plan = {};
    for (i = 0; i < keys.length; i++) {
        var g = groups[keys[i]];
        g.sort(function (a, b) { return a.pitch - b.pitch; });
        var sig = g.map(function (n) { return n.pitch; }).join(",");
        if (!plan.hasOwnProperty(sig)) {
            var r = rnd();
            plan[sig] = r < amount * 0.5 ? "up" : (r < amount * 0.8 ? "down" : (r < amount ? "vel" : "keep"));
        }
        var act = plan[sig];
        var hasBass = g.length >= 3 && g[1].pitch - g[0].pitch >= 10;
        var first = hasBass ? 1 : 0;
        if (act === "up" && g.length - first >= 2) {               // lowest upper voice up an octave
            if (g[first].pitch + 12 <= 127) { g[first].pitch += 12; changed++; }
        } else if (act === "down" && g.length - first >= 2) {      // top voice down an octave
            var top = g[g.length - 1];
            if (top.pitch - 12 > g[first].pitch - 12 && top.pitch - 12 >= 0) { top.pitch -= 12; changed++; }
        } else if (act === "vel") {
            var dv = Math.round((rnd() - 0.5) * 30);
            for (var j = 0; j < g.length; j++) g[j].velocity = clampInt(g[j].velocity + dv, 1, 127);
            changed++;
        }
        var seen = {};
        for (j = 0; j < g.length; j++) if (!seen[g[j].pitch]) { seen[g[j].pitch] = 1; out.push(g[j]); }
    }
    return { notes: out, changed: changed };
}


// ---------------------------------------------------------------- Live access
function getScale() {
    if (P.key === 0) {
        try {
            var song = new LiveAPI("live_set");
            var r = song.get("root_note");
            var ivs = song.get("scale_intervals");
            var nm = song.get("scale_name");
            if (r && r.length && ivs && ivs.length) {
                var arr = [];
                for (var i = 0; i < ivs.length; i++) arr.push(Number(ivs[i]));
                return { root: Number(r[0]) % 12, iv: arr, name: nm && nm.length ? String(nm[0]) : "Live scale" };
            }
        } catch (e) { /* Live 11 or older: no scale properties */ }
        post("gen: Live's scale not available, using the Key/Scale menus (C instead of 'Follow Live')\n");
        return { root: 0, iv: SCALES[P.scale].iv, name: SCALES[P.scale].name };
    }
    return { root: P.key - 1, iv: SCALES[P.scale].iv, name: SCALES[P.scale].name };
}


// Target = the track this device sits on, in the scene (row) selected in Session view.
function targetSlot() {
    var p = new LiveAPI("this_device");
    var path = "", guard = 0;
    while (guard++ < 12) {
        p = new LiveAPI(String(p.unquotedpath || p.path).replace(/"/g, "") + " canonical_parent");
        path = String(p.unquotedpath || p.path).replace(/"/g, "");
        if (/^live_set tracks \d+$/.test(path)) break;
        if (!path || path === "live_set" || Number(p.id) === 0) { path = ""; break; }
    }
    if (!/^live_set tracks \d+$/.test(path)) throw "put the device on a regular MIDI track";
    var trackIndex = Number(path.split(" ")[2]);
    var scenePath = String(new LiveAPI("live_set view selected_scene").unquotedpath || "").replace(/"/g, "");
    var m = scenePath.match(/scenes (\d+)/);
    var scene = m ? Number(m[1]) : 0;
    return { track: path, trackIndex: trackIndex, scene: scene, slot: path + " clip_slots " + scene };
}

function writeClip(notes, lengthBeats, label) {
    var tgt = targetSlot();
    var track = new LiveAPI(tgt.track);
    if (track.get("has_midi_input")[0] != 1) throw "this device must be on a MIDI track";
    var slot = new LiveAPI(tgt.slot);
    if (Number(slot.id) === 0) throw "no clip slot in the selected scene";
    if (slot.get("has_clip")[0] != 1) slot.call("create_clip", lengthBeats);
    var clip = new LiveAPI(tgt.slot + " clip");
    var oldEnd = Number(clip.get("loop_end")[0]);
    try {
        if (lengthBeats >= oldEnd) {
            clip.set("end_marker", lengthBeats);
            clip.set("loop_end", lengthBeats);
        } else {
            clip.set("loop_end", lengthBeats);
            clip.set("end_marker", lengthBeats);
        }
        clip.set("loop_start", 0);
        clip.set("start_marker", 0);
    } catch (e) { post("gen: could not resize clip (" + e + ")\n"); }

    clip.call("remove_notes_extended", 0, 128, 0, Math.max(lengthBeats, oldEnd));
    clip.call("add_new_notes", JSON.stringify({ notes: notes }));
    clip.set("name", label);
}


// ---------------------------------------------------------------- composition
function composeMelody(o) {
    var st = STYLES[o.style];
    var rnd = makeRng(o.seed > 0 ? o.seed : Math.floor(Math.random() * 999999) + 1);
    var density = 0.35 + o.density * 1.3;      // 0 -> sparse, 1 -> busy

    // pitch pool: scale tones over `span` octaves, plus the top root
    var ivs = uniqueSorted(o.intervals);
    var base = 12 * (o.octave + st.octShift + 2) + (o.root % 12);
    while (base + 12 * st.span > 127) base -= 12;
    while (base < 0) base += 12;
    var pool = [];
    var oc, i;
    for (oc = 0; oc < st.span; oc++) {
        for (i = 0; i < ivs.length; i++) {
            var p = base + 12 * oc + ivs[i];
            if (p <= 127) pool.push({ p: p, w: weightFor(st, ivs[i]) });
        }
    }
    if (base + 12 * st.span <= 127) pool.push({ p: base + 12 * st.span, w: weightFor(st, 0) });
    var maxW = 0;
    for (i = 0; i < pool.length; i++) if (pool[i].w > maxW) maxW = pool[i].w;
    var mid = Math.floor(pool.length / 3);

    function pickDur() {
        var tot = 0, k;
        for (k = 0; k < st.durs.length; k++) tot += st.durs[k][1];
        var r = rnd() * tot;
        for (k = 0; k < st.durs.length; k++) { r -= st.durs[k][1]; if (r <= 0) return st.durs[k][0]; }
        return st.durs[0][0];
    }

    function nextIdx(cur) {
        for (var t = 0; t < 8; t++) {
            var r = rnd(), d;
            var s = st.step, tot = s[0] + s[1] + s[2] + s[3];
            r *= tot;
            if (r < s[0]) d = 0;
            else if (r < s[0] + s[1]) d = 1;
            else if (r < s[0] + s[1] + s[2]) d = 2;
            else d = 3 + Math.floor(rnd() * 3);
            if (d !== 0) {
                var pUp = clamp(0.5 + 0.8 * (mid - cur) / pool.length, 0.15, 0.85);
                if (rnd() > pUp) d = -d;
            }
            var ni = clampInt(cur + d, 0, pool.length - 1);
            if (rnd() < st.octJump) ni = clampInt(cur + (rnd() < 0.5 ? ivs.length : -ivs.length), 0, pool.length - 1);
            if (rnd() < Math.sqrt(pool[ni].w / maxW)) return ni;
        }
        return cur;
    }

    function velFor(step) {
        var accent = (st.accentEvery > 0 && step % st.accentEvery === 0) || (st.accentProb > 0 && rnd() < st.accentProb);
        var v = accent ? st.vel[1] : st.vel[0];
        return clampInt(v + Math.round((rnd() - 0.5) * 10), 1, 127);
    }

    var tensionBar = -1;    // at most one chromatic "tension" note per motif bar
    function pitchOf(idx, bar) {
        var pitch = pool[idx].p;
        if (st.tension > 0 && tensionBar !== bar && rnd() < st.tension * 1.5) {
            tensionBar = bar;
            var rootPitch = pitch - ((pitch - base) % 12);
            var t = rootPitch + (rnd() < 0.5 ? 1 : 6);
            if (t >= 0 && t <= 127) pitch = t;
        }
        return pitch;
    }

    // --- base motif (st.motifBars bars, or fewer if the clip is shorter)
    var motifLen = Math.min(st.motifBars, o.bars);
    var motif = [];        // {step (absolute 16th), dur (16ths), idx, pitch, vel}
    var cur = 0, first = true;
    var b, s, n;
    for (b = 0; b < motifLen; b++) {
        for (s = 0; s < 16; s++) {
            var prob = Math.min(1, st.prob[s] * density);
            if (st.prob[s] <= 0) prob = 0;
            var forced = (b === 0 && s === 0 && rnd() < st.anchor);
            if (!(forced || rnd() < prob)) continue;
            var plain = first || forced;            // anchor notes stay on the scale
            cur = first ? 0 : nextIdx(cur);
            if (forced) cur = 0;
            first = false;
            var abs = b * 16 + s;
            var dur = Math.min(pickDur(), motifLen * 16 - abs);
            motif.push({ step: abs, dur: dur, idx: cur, pitch: plain ? pool[cur].p : pitchOf(cur, b), vel: velFor(s) });
            if (st.chord > 0 && rnd() < st.chord) {
                var ci = clampInt(cur + 2, 0, pool.length - 1);
                motif.push({ step: abs, dur: dur, idx: ci, pitch: pool[ci].p, vel: Math.max(1, velFor(s) - 8) });
                if (rnd() < 0.4) {
                    var c2 = clampInt(cur + 4, 0, pool.length - 1);
                    motif.push({ step: abs, dur: dur, idx: c2, pitch: pool[c2].p, vel: Math.max(1, velFor(s) - 14) });
                }
            }
        }
    }

    if (motif.length === 0) motif.push({ step: 0, dur: st.durs[0][0], idx: 0, pitch: pool[0].p, vel: st.vel[0] });

    // --- repeat the motif across the clip with controlled mutation
    var all = [];
    for (b = 0; b < o.bars; b++) {
        var cycle = Math.floor(b / motifLen);
        var mut = o.variation * (b % 4 === 3 ? 1.8 : 1.0) * (cycle === 0 ? 0 : 1);
        for (n = 0; n < motif.length; n++) {
            var m = motif[n];
            var inBar = Math.floor(m.step / 16);
            if (inBar !== (b % motifLen)) continue;
            var step = b * 16 + (m.step % 16);
            var idx = m.idx, pitch = m.pitch, vel = m.vel, dur = m.dur;
            if (mut > 0) {
                var r = rnd();
                if (r < mut * 0.30) continue;                                   // drop
                if (r < mut * 0.60) {                                           // move one degree
                    idx = clampInt(idx + (rnd() < 0.5 ? 1 : -1), 0, pool.length - 1);
                    pitch = pool[idx].p;
                } else if (r < mut * 0.75) {
                    vel = clampInt(vel + Math.round((rnd() - 0.5) * 30), 1, 127);
                }
            }
            all.push({ step: step, dur: dur, pitch: pitch, vel: vel });
        }
        // ghost note on an empty off-step
        if (b >= motifLen && !st.overlap && rnd() < o.variation * 0.5 && st.prob[6] > 0) {
            var gs = b * 16 + (rnd() < 0.5 ? 6 : 14);
            var taken = false;
            for (n = 0; n < all.length; n++) if (all[n].step === gs) taken = true;
            if (!taken) {
                var gi = nextIdx(rndInt(rnd, pool.length));
                all.push({ step: gs, dur: 1, pitch: pool[gi].p, vel: clampInt(st.vel[0] - 15, 1, 127) });
            }
        }
    }

    // --- follow the chord track: strong beats and long notes land on chord tones,
    //     other notes stay in scale + chord tones (chromatic tension kept only for styles that use it)
    if (o.chords) {
        var scalePcs = {};
        for (i = 0; i < ivs.length; i++) scalePcs[(o.root + ivs[i]) % 12] = 1;
        all.sort(function (a, c) { return a.step - c.step; });
        var prevP = -1, lo = Math.max(0, base - 5), hi = Math.min(127, base + 12 * st.span + 5);
        for (n = 0; n < all.length; n++) {
            var it = all[n];
            var ch = o.chords[Math.min(o.chords.length - 1, Math.floor(it.step / 4))];
            if (!ch) continue;
            var chordSet = {}, allowed = {}, k;
            for (k in scalePcs) allowed[k] = 1;
            for (k = 0; k < ch.pcs.length; k++) { chordSet[ch.pcs[k]] = 1; allowed[ch.pcs[k]] = 1; }
            var pc = it.pitch % 12;
            var strong = (it.step % 8 === 0) || it.dur >= 4;
            var target = null;
            if (strong || rnd() < 0.3) target = chordSet;
            else if (!allowed[pc] && st.tension <= 0) target = allowed;
            if (target && !target[pc]) it.pitch = snapTo(it.pitch, target, prevP, lo, hi);
            prevP = it.pitch;
        }
        // stacked notes may have collapsed onto the same pitch
        var seenNote = {}, dedup = [];
        for (n = 0; n < all.length; n++) {
            var nk = all[n].step + ":" + all[n].pitch;
            if (!seenNote[nk]) { seenNote[nk] = 1; dedup.push(all[n]); }
        }
        all = dedup;
    }

    // --- sort and cut overlaps (monophonic styles)
    all.sort(function (a, c) { return a.step - c.step || a.pitch - c.pitch; });
    var total = o.bars * 16;
    var out = [];
    for (n = 0; n < all.length; n++) {
        var a = all[n];
        var len = a.dur;
        if (!st.overlap) {
            for (var q = n + 1; q < all.length; q++) {
                if (all[q].step > a.step) { len = Math.min(len, all[q].step - a.step); break; }
            }
        }
        len = Math.min(len, total - a.step);
        if (len <= 0) continue;
        if (!st.overlap && n > 0 && out.length && a.step === all[n - 1].step) continue; // one voice per step
        out.push({
            pitch: a.pitch,
            start_time: round4(a.step * 0.25),
            duration: round4(Math.max(0.0625, len * 0.25 * st.gate)),
            velocity: a.vel,
            mute: 0
        });
    }
    return out;
}

// ---------------------------------------------------------------- helpers
// nearest pitch whose pitch class is in `set`; ties go toward the previous note (smoother line)
function snapTo(pitch, set, prev, lo, hi) {
    for (var d = 1; d <= 6; d++) {
        var up = pitch + d, dn = pitch - d;
        var okUp = up <= hi && up <= 127 && set[up % 12];
        var okDn = dn >= lo && dn >= 0 && set[((dn % 12) + 12) % 12];
        if (okUp && okDn) return (prev >= 0 && prev > pitch) ? up : dn;
        if (okUp) return up;
        if (okDn) return dn;
    }
    return pitch;
}

function weightFor(st, iv) { return st.w.hasOwnProperty(iv) ? st.w[iv] : st.w.def; }

// ---------------------------------------------------------------- composition
function composeChords(o) {
    var st = CSTYLES[o.style];
    var rnd = makeRng(o.seed > 0 ? o.seed : Math.floor(Math.random() * 999999) + 1);
    var ivs = uniqueSorted(o.intervals), L = ivs.length;
    var perBar = o.rate > 0 ? o.rate : st.rate;
    var total = o.bars * 16;
    var chordSteps = Math.round(16 / perBar);
    var nChords = Math.max(1, Math.round(total / chordSteps));
    chordSteps = Math.max(1, Math.round(total / nChords));

    // degree weights mapped onto the scale size (pentatonic etc.)
    function degW(d) { var w = st.deg.hasOwnProperty(d) ? st.deg[d] : 0.4; return w; }
    function pickDegree(prev, isLast) {
        var cands = [], k;
        for (k = 0; k < L; k++) {
            var w = degW(k);
            if (isLast) w *= st.cadence.indexOf(k) >= 0 ? 4 : 0.3;
            if (k === prev) w *= st.repeat;
            if (!inScale(k, 7)) w *= 0.35;                   // degrees without a perfect 5th sound unstable
            if (isLast && k === 0) w *= 0.1;                  // the loop returns to i next
            cands.push([k, w]);
        }
        return weighted(rnd, cands);
    }
    function inScale(deg, semi) { return ivs.indexOf((ivs[deg] + semi) % 12) >= 0; }
    function fifthOf(deg) { return inScale(deg, 7) ? 7 : 0; }
    function offsets(deg, type) {
        var T = TYPES[type];
        if (T.semis) return T.semis.slice();
        var out = [0], got = 0;
        for (var i = 0; i < T.tones.length; i++) {
            for (var j = 0; j < T.tones[i].length; j++) {
                if (inScale(deg, T.tones[i][j])) { out.push(T.tones[i][j]); got++; break; }
            }
        }
        if (T.need && got < T.tones.length) return null;
        if (out.length < 2) return [0, 7];
        return out;
    }
    function pickType(deg) {
        var cands = [];
        for (var t = 0; t < st.types.length; t++) {
            var name = st.types[t][0], w = st.types[t][1], T = TYPES[name];
            if (T.ext) w *= 0.15 + o.complexity * 2;
            if (T.needP5 && fifthOf(deg) !== 7) w = 0;
            if (w > 0 && !T.semis && offsets(deg, name) === null) w = 0;
            cands.push([name, w]);
        }
        var r = weighted(rnd, cands);
        return r || "triad";
    }

    // --- phrase (<= 4 chords) repeated, with variation on the repeats
    var P_LEN = Math.min(4, nChords);
    var phrase = [], prev = -1, c;
    for (c = 0; c < P_LEN; c++) {
        var d = c === 0 ? 0 : pickDegree(prev, c === P_LEN - 1 && P_LEN > 1);
        phrase.push({ deg: d, type: pickType(d) });
        prev = d;
    }
    var chords = [];
    for (c = 0; c < nChords; c++) {
        var base = phrase[c % P_LEN], ch = { deg: base.deg, type: base.type };
        var pos = c % P_LEN;
        if (c >= P_LEN && pos !== 0) {
            if (rnd() < o.variation * 0.5) {
                var pd = chords[c - 1].deg;
                ch.deg = pickDegree(pd, pos === P_LEN - 1);
                ch.type = pickType(ch.deg);
            } else if (rnd() < o.variation * 0.4) ch.type = pickType(ch.deg);
        }
        chords.push(ch);
    }

    // --- voicing with voice leading
    var center = 12 * (o.octave + st.octShift + 2) + 4;      // octave 3 -> around E4 (64)
    center = clampInt(center, 30, 100);
    var prevV = null, names = [], notes = [];
    var pat = pickPattern(st, o.density, rnd);
    for (c = 0; c < nChords; c++) {
        var cd = chords[c];
        var rootPc = (o.root + ivs[cd.deg]) % 12;
        var offs = offsets(cd.deg, cd.type);
        var voices = voice(rootPc, offs, center, prevV, st, o.complexity, rnd);
        prevV = voices;
        var pcs = [];
        for (var v = 0; v < offs.length; v++) { var pc = (rootPc + offs[v]) % 12; if (pcs.indexOf(pc) < 0) pcs.push(pc); }
        pcs.sort(function (a, b) { return a - b; });
        names.push(fullChordName(pcs, rootPc, cd.type));
        var all = voices.slice();
        if (st.bass) {
            var bp = center - 12 - ((center - 12 - rootPc) % 12 + 12) % 12;   // root at or below center-12
            if (bp < center - 19) bp += 12;
            if (all.indexOf(bp) < 0 && bp >= 0) all.unshift(bp);
        }
        var c0 = c * chordSteps, c1 = (c === nChords - 1) ? total : (c + 1) * chordSteps;
        var hits = hitsFor(pat, c0, c1, st, c === nChords - 1);
        for (var h = 0; h < hits.length; h++) {
            var acc = hits[h].s % 16 === 0;
            for (v = 0; v < all.length; v++) {
                if (all[v] < 0 || all[v] > 127) continue;
                notes.push({
                    pitch: all[v],
                    start_time: round4(hits[h].s * 0.25),
                    duration: round4(hits[h].len * 0.25),
                    velocity: clampInt((acc ? st.vel[1] : st.vel[0]) + Math.round((rnd() - 0.5) * 8) - (v === 0 && st.bass ? 6 : 0), 1, 127),
                    mute: 0
                });
            }
        }
    }
    return { notes: notes, names: names, chords: chords };
}

function pickPattern(st, density, rnd) {
    var n = st.patterns.length;
    var i = clampInt(density * (n - 1) + (rnd() - 0.5) * 0.6, 0, n - 1);
    return st.patterns[i];
}

// hits for one chord spanning [c0, c1) in 16th steps
function hitsFor(pat, c0, c1, st, isLast) {
    var out = [];
    if (pat === "hold") {
        var len = (c1 - c0) * st.gate + (isLast ? 0 : st.legato * 4);
        out.push({ s: c0, len: Math.max(0.25, Math.min(len, isLast ? c1 - c0 : len)) });
        return out;
    }
    for (var bar = Math.floor(c0 / 16) * 16; bar < c1; bar += 16) {
        for (var i = 0; i < pat.length; i++) {
            var s = bar + pat[i][0];
            if (s < c0 || s >= c1) continue;
            var l = Math.min(pat[i][1], c1 - s) * st.gate;
            out.push({ s: s, len: Math.max(0.25, l) });
        }
    }
    if (!out.length) out.push({ s: c0, len: Math.max(0.25, Math.min(2, c1 - c0) * st.gate) });   // chord shorter than the pattern grid
    return out;
}

// choose the inversion/octave closest to the previous chord
function voice(rootPc, offs, center, prevV, st, complexity, rnd) {
    var rootP = center - 6 + (((rootPc - (center - 6)) % 12) + 12) % 12;      // root in [center-6, center+6)
    var best = null, bestScore = 1e9;
    var maxInv = (st.inversions || complexity > 0.6) ? offs.length : 1;
    for (var inv = 0; inv < maxInv; inv++) {
        for (var oc = -1; oc <= 1; oc++) {
            var vs = [];
            for (var i = 0; i < offs.length; i++) vs.push(rootP + offs[i] + (i < inv ? 12 : 0) + 12 * oc);
            if (st.spread > 0 && vs.length >= 3 && rnd() < st.spread * 0.5) vs[1] += 12;      // open voicing
            vs.sort(function (a, b) { return a - b; });
            if (vs[0] < center - 12 || vs[vs.length - 1] > center + 21) continue;
            var score;
            if (prevV) {
                score = 0;
                for (i = 0; i < vs.length; i++) {
                    var near = 99;
                    for (var j = 0; j < prevV.length; j++) near = Math.min(near, Math.abs(vs[i] - prevV[j]));
                    score += near;
                }
                score = score / vs.length + Math.abs(mean(vs) - mean(prevV)) * 0.5 + Math.abs(mean(vs) - center) * 0.15;
            } else score = Math.abs(mean(vs) - center) + inv * 0.5;
            if (score < bestScore) { bestScore = score; best = vs; }
        }
    }
    if (!best) { best = []; for (i = 0; i < offs.length; i++) best.push(rootP + offs[i]); }
    var uniq = [];
    for (i = 0; i < best.length; i++) if (uniq.indexOf(best[i]) < 0 && best[i] >= 0 && best[i] <= 127) uniq.push(best[i]);
    return uniq;
}

// ---------------------------------------------------------------- naming
var NAME_TYPES = [
    { s: "maj7", iv: [0, 4, 7, 11] }, { s: "m7", iv: [0, 3, 7, 10] }, { s: "7", iv: [0, 4, 7, 10] },
    { s: "m7b5", iv: [0, 3, 6, 10] }, { s: "mMaj7", iv: [0, 3, 7, 11] },
    { s: "", iv: [0, 4, 7] }, { s: "m", iv: [0, 3, 7] }, { s: "dim", iv: [0, 3, 6] }, { s: "aug", iv: [0, 4, 8] },
    { s: "sus4", iv: [0, 5, 7] }, { s: "sus2", iv: [0, 2, 7] }, { s: "5", iv: [0, 7] },
    { s: "m(no5)", iv: [0, 3] }, { s: "(no5)", iv: [0, 4] }
];
function fullChordName(pcs, root, type) {
    if (type === "cluster") return noteName(root) + "5(b2)";
    var best = null, bestLen = -1;
    for (var t = 0; t < NAME_TYPES.length; t++) {
        var iv = NAME_TYPES[t].iv, ok = true;
        for (var j = 0; j < iv.length; j++) if (pcs.indexOf((root + iv[j]) % 12) < 0) { ok = false; break; }
        if (ok && iv.length > bestLen) { bestLen = iv.length; best = NAME_TYPES[t].s; }
    }
    var name = noteName(root) + (best === null ? "?" : best);
    if (type === "add9" || type === "ninth") {
        if (type === "ninth" && /7/.test(name)) name = name.replace(/maj7$/, "maj9").replace(/m7$/, "m9").replace(/m7b5$/, "m9b5").replace(/7$/, "9");
        else name += "add9";
    }
    return name;
}


// ---------------------------------------------------------------- helpers

// ---------------------------------------------------------------- helpers
function weighted(rnd, cands) {
    var tot = 0, i;
    for (i = 0; i < cands.length; i++) tot += cands[i][1];
    if (tot <= 0) return cands.length ? cands[0][0] : null;
    var r = rnd() * tot;
    for (i = 0; i < cands.length; i++) { r -= cands[i][1]; if (r <= 0) return cands[i][0]; }
    return cands[cands.length - 1][0];
}
function mean(a) { var s = 0; for (var i = 0; i < a.length; i++) s += a[i]; return s / a.length; }

function makeRng(seed) {
    var s = seed % 2147483647; if (s <= 0) s += 2147483646;
    for (var w = 0; w < 12; w++) s = (s * 16807) % 2147483647;   // warm-up: small seeds start near 0
    return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
function rndInt(rnd, n) { return Math.floor(rnd() * n); }
function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }
function clampInt(v, lo, hi) { return clamp(Math.round(Number(v)), lo, hi); }
function round4(x) { return Math.round(x * 10000) / 10000; }
function uniqueSorted(a) {
    var seen = {}, out = [];
    for (var i = 0; i < a.length; i++) { var v = ((a[i] % 12) + 12) % 12; if (!seen[v]) { seen[v] = 1; out.push(v); } }
    out.sort(function (x, y) { return x - y; });
    return out;
}
function noteName(pc) { return ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"][((pc % 12) + 12) % 12]; }


if (typeof module !== "undefined" && module.exports) {
    module.exports = { composeMelody: composeMelody, composeChords: composeChords, STYLES: STYLES, CSTYLES: CSTYLES,
        SCALES: SCALES, RATES: RATES, chordsPerBeat: chordsPerBeat, chordName: chordName, fullChordName: fullChordName,
        varyMelody: varyMelody, varyChords: varyChords };
}
