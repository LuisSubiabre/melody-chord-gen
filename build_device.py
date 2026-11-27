#!/usr/bin/env python3
"""Builds MelodyChordGen.maxpat and MelodyChordGen.amxd (Max for Live MIDI Effect) next to this script."""
import json, struct, os

HERE = os.path.dirname(os.path.abspath(__file__))
boxes, lines = [], []
_n = [0]


def nid():
    _n[0] += 1
    return f"obj-{_n[0]}"


def add(box):
    i = nid()
    box["id"] = i
    boxes.append({"box": box})
    return i


def connect(src, dst, outlet=0, inlet=0):
    lines.append({"patchline": {"source": [src, outlet], "destination": [dst, inlet]}})


def live_param(longname, ptype, extra):
    d = {"parameter_longname": longname, "parameter_shortname": longname, "parameter_type": ptype,
         "parameter_modmode": 0}
    d.update(extra)
    return {"valueof": d}


def label(text, x, y, w=70):
    add({"maxclass": "comment", "text": text, "numinlets": 1, "numoutlets": 0, "fontsize": 9.0,
         "patching_rect": [20, 20, w, 17], "presentation": 1, "presentation_rect": [x, y, w, 17]})


# --- MIDI pass-through (so the device can sit on any MIDI track without eating notes)
mi = add({"maxclass": "newobj", "text": "midiin", "numinlets": 1, "numoutlets": 1, "outlettype": ["int"],
          "patching_rect": [20, 20, 45, 22]})
mo = add({"maxclass": "newobj", "text": "midiout", "numinlets": 1, "numoutlets": 0,
          "patching_rect": [20, 60, 55, 22]})
connect(mi, mo)

engine = add({"maxclass": "newobj", "text": "js gen.js", "numinlets": 1, "numoutlets": 4,
              "outlettype": ["", "", "", ""], "patching_rect": [300, 400, 120, 22]})

styles = ["Dark Techno", "Ambient", "Industrial", "Acid", "Melodic Techno"]
keys = ["Follow Live", "C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
scales = ["Minor", "Phrygian", "Dorian", "Harmonic Minor", "Locrian", "Phrygian Dom.", "Major", "Lydian",
          "Mixolydian", "Minor Pentatonic"]


def menu(name, msg, items, x, y, w, row_y, init=0):
    m = add({"maxclass": "live.menu", "numinlets": 1, "numoutlets": 3, "outlettype": ["", "", "float"],
             "parameter_enable": 1, "varname": name, "fontsize": 10.0,
             "patching_rect": [20 + row_y, 100, w, 15], "presentation": 1, "presentation_rect": [x, y, w, 15],
             "saved_attribute_attributes": live_param(name, 2, {
                 "parameter_enum": items, "parameter_initial": [init], "parameter_initial_enable": 1,
                 "parameter_mmax": len(items) - 1})})
    p = add({"maxclass": "newobj", "text": f"prepend {msg}", "numinlets": 1, "numoutlets": 1,
             "outlettype": [""], "patching_rect": [20 + row_y, 160, 90, 22]})
    connect(m, p)
    connect(p, engine)


def numbox(name, msg, lo, hi, init, x, y, w, row_y):
    m = add({"maxclass": "live.numbox", "numinlets": 1, "numoutlets": 2, "outlettype": ["", "float"],
             "parameter_enable": 1, "varname": name, "fontsize": 10.0,
             "patching_rect": [20 + row_y, 220, w, 15], "presentation": 1, "presentation_rect": [x, y, w, 15],
             "saved_attribute_attributes": live_param(name, 1, {
                 "parameter_mmin": lo, "parameter_mmax": hi, "parameter_initial": [init],
                 "parameter_initial_enable": 1, "parameter_unitstyle": 0})})
    p = add({"maxclass": "newobj", "text": f"prepend {msg}", "numinlets": 1, "numoutlets": 1,
             "outlettype": [""], "patching_rect": [20 + row_y, 260, 90, 22]})
    connect(m, p)
    connect(p, engine)


def dial(name, msg, init, x, y, row_y):
    m = add({"maxclass": "live.dial", "numinlets": 1, "numoutlets": 2, "outlettype": ["", "float"],
             "parameter_enable": 1, "varname": name, "showname": 1, "shownumber": 1,
             "patching_rect": [20 + row_y, 300, 44, 48], "presentation": 1, "presentation_rect": [x, y, 44, 48],
             "saved_attribute_attributes": live_param(name, 0, {
                 "parameter_mmin": 0.0, "parameter_mmax": 100.0, "parameter_initial": [init],
                 "parameter_initial_enable": 1, "parameter_unitstyle": 0})})
    p = add({"maxclass": "newobj", "text": f"prepend {msg}", "numinlets": 1, "numoutlets": 1,
             "outlettype": [""], "patching_rect": [20 + row_y, 360, 90, 22]})
    connect(m, p)
    connect(p, engine)



# extra helpers ---------------------------------------------------------------
def tbutton(text, x, y, w, h, varname, fontsize=12.0, msg=None):
    b = add({"maxclass": "textbutton", "text": text, "texton": text, "numinlets": 1, "numoutlets": 3,
             "outlettype": ["", "", "int"], "fontsize": fontsize, "bgcolor": [0.24, 0.24, 0.26, 1.0],
             "bgoncolor": [0.55, 0.45, 0.85, 1.0], "textcolor": [1, 1, 1, 1], "textoncolor": [1, 1, 1, 1],
             "bordercolor": [0.5, 0.5, 0.55, 1.0], "rounded": 6.0, "varname": varname,
             "patching_rect": [20 + x * 2, 600, w, h], "presentation": 1, "presentation_rect": [x, y, w, h]})
    t = add({"maxclass": "newobj", "text": "t b", "numinlets": 1, "numoutlets": 1, "outlettype": ["bang"],
             "patching_rect": [20 + x * 2, 640, 30, 22]})
    connect(b, t)
    if msg:
        m = add({"maxclass": "message", "text": msg, "numinlets": 2, "numoutlets": 1, "outlettype": [""],
                 "patching_rect": [20 + x * 2, 670, 60, 22]})
        connect(t, m); connect(m, engine)
        return m
    connect(t, engine)
    return t


def mapbutton(name, x, y, target):
    """Small live.button = a Live parameter, so it can be MIDI/key-mapped or used from Push."""
    b = add({"maxclass": "live.button", "numinlets": 1, "numoutlets": 1, "outlettype": ["bang"],
             "parameter_enable": 1, "varname": name + "Map",
             "patching_rect": [700, 600 + y, 18, 18], "presentation": 1, "presentation_rect": [x, y, 16, 16],
             "saved_attribute_attributes": live_param(name, 2, {
                 "parameter_enum": ["off", "on"], "parameter_mmax": 1, "parameter_initial": [0],
                 "parameter_initial_enable": 0})})
    connect(b, target)


styles = ["Dark Techno", "Ambient", "Industrial", "Acid", "Melodic Techno"]
rates = ["Auto (style)", "Every 4 bars", "Every 2 bars", "Every bar", "2 per bar"]

# Layout (presentation, 440 x 169) --------------------------------------------
label("Mode", 8, 6, 40);    menu("Mode", "mode", ["Melody", "Chords"], 8, 22, 64, 0, 0)
label("Style", 78, 6, 40);  menu("Style", "style", styles, 78, 22, 100, 100, 0)
label("Key", 184, 6, 40);   menu("Key", "key", keys, 184, 22, 70, 210, 0)
label("Scale", 260, 6, 40); menu("Scale", "scale", scales, 260, 22, 118, 300, 0)
label("Key: Follow Live = use the project's scale (Live 12) - all instances stay in the same key", 8, 40, 424)

label("Bars", 8, 56, 40);    numbox("Bars", "bars", 1, 16, 4, 8, 68, 40, 430)
label("Octave", 54, 56, 44); numbox("Octave", "octave", 1, 6, 3, 54, 68, 40, 480)
label("Seed (0=random)", 100, 56, 96)
# Seed numbox built by hand so the script can push the last seed into it ("Use")
seedbox = add({"maxclass": "live.numbox", "numinlets": 1, "numoutlets": 2, "outlettype": ["", "float"],
               "parameter_enable": 1, "varname": "Seed", "fontsize": 10.0,
               "patching_rect": [560, 220, 60, 15], "presentation": 1, "presentation_rect": [100, 68, 62, 15],
               "saved_attribute_attributes": live_param("Seed", 1, {
                   "parameter_mmin": 0, "parameter_mmax": 999999, "parameter_initial": [0],
                   "parameter_initial_enable": 1, "parameter_unitstyle": 0})})
sp = add({"maxclass": "newobj", "text": "prepend seed", "numinlets": 1, "numoutlets": 1, "outlettype": [""],
          "patching_rect": [560, 260, 80, 22]})
connect(seedbox, sp); connect(sp, engine)
connect(engine, seedbox, outlet=2)
tbutton("Use", 164, 68, 32, 15, "UseSeed", fontsize=9.0, msg="useseed")

label("Chords from (Melody)", 204, 56, 120)
cmenu = add({"maxclass": "umenu", "numinlets": 1, "numoutlets": 3, "outlettype": ["int", "", ""],
             "items": ["Off"], "fontsize": 10.0, "varname": "ChordTrack",
             "bgcolor": [0.2, 0.2, 0.22, 1.0], "textcolor": [1, 1, 1, 1],
             "patching_rect": [820, 100, 100, 22], "presentation": 1, "presentation_rect": [204, 68, 100, 17]})
cprep = add({"maxclass": "newobj", "text": "prepend chordtrack", "numinlets": 1, "numoutlets": 1,
             "outlettype": [""], "patching_rect": [820, 140, 110, 22]})
connect(cmenu, cprep); connect(cprep, engine)
connect(engine, cmenu, outlet=1)
tbutton("↻", 306, 68, 16, 17, "RefreshTracks", fontsize=11.0, msg="refresh")
thisdev = add({"maxclass": "newobj", "text": "live.thisdevice", "numinlets": 1, "numoutlets": 3,
               "outlettype": ["bang", "int", "int"], "patching_rect": [820, 180, 90, 22]})
rmsg = add({"maxclass": "message", "text": "refresh", "numinlets": 2, "numoutlets": 1,
            "outlettype": [""], "patching_rect": [820, 220, 50, 22]})
connect(thisdev, rmsg); connect(rmsg, engine)

# saved with the Live Set: name of the chosen chord track (blob parameter, not automatable)
pat = add({"maxclass": "newobj", "text": "pattr chordtrackname", "numinlets": 1, "numoutlets": 3,
           "outlettype": ["", "", ""], "parameter_enable": 1, "varname": "chordtrackname",
           "patching_rect": [960, 140, 130, 22],
           "saved_attribute_attributes": live_param("ChordTrackName", 3, {"parameter_invisible": 1})})
connect(engine, pat, outlet=3)
rprep = add({"maxclass": "newobj", "text": "prepend restorechord", "numinlets": 1, "numoutlets": 1,
             "outlettype": [""], "patching_rect": [960, 180, 120, 22]})
connect(pat, rprep); connect(rprep, engine)

label("Chord change (Chords)", 328, 56, 112); menu("Rate", "rate", rates, 328, 68, 104, 900, 0)

dial("Density", "density", 40, 8, 96, 600)
dial("Variation", "variation", 30, 58, 96, 660)
dial("Complexity", "complexity", 40, 108, 96, 720)

gen_t = tbutton("Generate", 164, 100, 130, 36, "GenerateButton")
vary_m = tbutton("Vary", 300, 100, 80, 36, "VaryButton", msg="vary")
mapbutton("Generate", 390, 104, gen_t)
mapbutton("Vary", 414, 104, vary_m)
label("Gen", 386, 121, 26); label("Vary", 410, 121, 30)

stat = add({"maxclass": "comment", "text": "WAITING: gen.js not loaded (put it next to the .amxd)",
            "numinlets": 1, "numoutlets": 0, "fontsize": 9.0,
            "patching_rect": [300, 440, 400, 20], "presentation": 1, "presentation_rect": [8, 150, 424, 17]})
connect(engine, stat)
lb = add({"maxclass": "newobj", "text": "loadbang", "numinlets": 1, "numoutlets": 1,
          "outlettype": ["bang"], "patching_rect": [300, 340, 60, 22]})
ping = add({"maxclass": "message", "text": "ping", "numinlets": 2, "numoutlets": 1,
            "outlettype": [""], "patching_rect": [300, 370, 40, 22]})
connect(lb, ping); connect(ping, engine)

patcher = {
    "patcher": {
        "fileversion": 1,
        "appversion": {"major": 8, "minor": 6, "revision": 0, "architecture": "x64", "modernui": 1},
        "classnamespace": "box",
        "rect": [100.0, 100.0, 760.0, 600.0],
        "bglocked": 0, "openinpresentation": 1,
        "default_fontsize": 10.0, "default_fontface": 0, "default_fontname": "Arial Bold",
        "gridonopen": 1, "gridsize": [15.0, 15.0], "gridsnaponopen": 1, "objectsnaponopen": 1,
        "statusbarvisible": 2, "toolbarvisible": 1, "boxanimatetime": 200,
        "enablehscroll": 1, "enablevscroll": 1, "devicewidth": 440.0,
        "description": "Melody and chord generator that follows the Live Set's key and scale",
        "digest": "", "tags": "", "style": "", "subpatcher_template": "",
        "boxes": boxes, "lines": lines, "autosave": 0,
    }
}

js = json.dumps(patcher, indent=1)
with open(os.path.join(HERE, "MelodyChordGen.maxpat"), "w") as f:
    f.write(js)

# .amxd container: 'ampf' <u32 4> 'mmmm' 'meta' <u32 4> <u32 0> 'ptch' <u32 len> <json + NUL>
payload = js.encode("utf-8") + b"\n\x00"
amxd = (b"ampf" + struct.pack("<I", 4) + b"mmmm" +
        b"meta" + struct.pack("<I", 4) + struct.pack("<I", 0) +
        b"ptch" + struct.pack("<I", len(payload)) + payload)
with open(os.path.join(HERE, "MelodyChordGen.amxd"), "wb") as f:
    f.write(amxd)
print("boxes:", len(boxes), "lines:", len(lines), "amxd bytes:", len(amxd))
