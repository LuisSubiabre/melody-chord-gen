{
 "patcher": {
  "fileversion": 1,
  "appversion": {
   "major": 8,
   "minor": 6,
   "revision": 0,
   "architecture": "x64",
   "modernui": 1
  },
  "classnamespace": "box",
  "rect": [
   100.0,
   100.0,
   760.0,
   600.0
  ],
  "bglocked": 0,
  "openinpresentation": 1,
  "default_fontsize": 10.0,
  "default_fontface": 0,
  "default_fontname": "Arial Bold",
  "gridonopen": 1,
  "gridsize": [
   15.0,
   15.0
  ],
  "gridsnaponopen": 1,
  "objectsnaponopen": 1,
  "statusbarvisible": 2,
  "toolbarvisible": 1,
  "boxanimatetime": 200,
  "enablehscroll": 1,
  "enablevscroll": 1,
  "devicewidth": 440.0,
  "description": "Melody and chord generator that follows the Live Set's key and scale",
  "digest": "",
  "tags": "",
  "style": "",
  "subpatcher_template": "",
  "boxes": [
   {
    "box": {
     "maxclass": "newobj",
     "text": "midiin",
     "numinlets": 1,
     "numoutlets": 1,
     "outlettype": [
      "int"
     ],
     "patching_rect": [
      20,
      20,
      45,
      22
     ],
     "id": "obj-1"
    }
   },
   {
    "box": {
     "maxclass": "newobj",
     "text": "midiout",
     "numinlets": 1,
     "numoutlets": 0,
     "patching_rect": [
      20,
      60,
      55,
      22
     ],
     "id": "obj-2"
    }
   },
   {
    "box": {
     "maxclass": "newobj",
     "text": "js gen.js",
     "numinlets": 1,
     "numoutlets": 4,
     "outlettype": [
      "",
      "",
      "",
      ""
     ],
     "patching_rect": [
      300,
      400,
      120,
      22
     ],
     "id": "obj-3"
    }
   },
   {
    "box": {
     "maxclass": "comment",
     "text": "Mode",
     "numinlets": 1,
     "numoutlets": 0,
     "fontsize": 9.0,
     "patching_rect": [
      20,
      20,
      40,
      17
     ],
     "presentation": 1,
     "presentation_rect": [
      8,
      6,
      40,
      17
     ],
     "id": "obj-4"
    }
   },
   {
    "box": {
     "maxclass": "live.menu",
     "numinlets": 1,
     "numoutlets": 3,
     "outlettype": [
      "",
      "",
      "float"
     ],
     "parameter_enable": 1,
     "varname": "Mode",
     "fontsize": 10.0,
     "patching_rect": [
      20,
      100,
      64,
      15
     ],
     "presentation": 1,
     "presentation_rect": [
      8,
      22,
      64,
      15
     ],
     "saved_attribute_attributes": {
      "valueof": {
       "parameter_longname": "Mode",
       "parameter_shortname": "Mode",
       "parameter_type": 2,
       "parameter_modmode": 0,
       "parameter_enum": [
        "Melody",
        "Chords"
       ],
       "parameter_initial": [
        0
       ],
       "parameter_initial_enable": 1,
       "parameter_mmax": 1
      }
     },
     "id": "obj-5"
    }
   },
   {
    "box": {
     "maxclass": "newobj",
     "text": "prepend mode",
     "numinlets": 1,
     "numoutlets": 1,
     "outlettype": [
      ""
     ],
     "patching_rect": [
      20,
      160,
      90,
      22
     ],
     "id": "obj-6"
    }
   },
   {
    "box": {
     "maxclass": "comment",
     "text": "Style",
     "numinlets": 1,
     "numoutlets": 0,
     "fontsize": 9.0,
     "patching_rect": [
      20,
      20,
      40,
      17
     ],
     "presentation": 1,
     "presentation_rect": [
      78,
      6,
      40,
      17
     ],
     "id": "obj-7"
    }
   },
   {
    "box": {
     "maxclass": "live.menu",
     "numinlets": 1,
     "numoutlets": 3,
     "outlettype": [
      "",
      "",
      "float"
     ],
     "parameter_enable": 1,
     "varname": "Style",
     "fontsize": 10.0,
     "patching_rect": [
      120,
      100,
      100,
      15
     ],
     "presentation": 1,
     "presentation_rect": [
      78,
      22,
      100,
      15
     ],
     "saved_attribute_attributes": {
      "valueof": {
       "parameter_longname": "Style",
       "parameter_shortname": "Style",
       "parameter_type": 2,
       "parameter_modmode": 0,
       "parameter_enum": [
        "Dark Techno",
        "Ambient",
        "Industrial",
        "Acid",
        "Melodic Techno"
       ],
       "parameter_initial": [
        0
       ],
       "parameter_initial_enable": 1,
       "parameter_mmax": 4
      }
     },
     "id": "obj-8"
    }
   },
   {
    "box": {
     "maxclass": "newobj",
     "text": "prepend style",
     "numinlets": 1,
     "numoutlets": 1,
     "outlettype": [
      ""
     ],
     "patching_rect": [
      120,
      160,
      90,
      22
     ],
     "id": "obj-9"
    }
   },
   {
    "box": {
     "maxclass": "comment",
     "text": "Key",
     "numinlets": 1,
     "numoutlets": 0,
     "fontsize": 9.0,
     "patching_rect": [
      20,
      20,
      40,
      17
     ],
     "presentation": 1,
     "presentation_rect": [
      184,
      6,
      40,
      17
     ],
     "id": "obj-10"
    }
   },
   {
    "box": {
     "maxclass": "live.menu",
     "numinlets": 1,
     "numoutlets": 3,
     "outlettype": [
      "",
      "",
      "float"
     ],
     "parameter_enable": 1,
     "varname": "Key",
     "fontsize": 10.0,
     "patching_rect": [
      230,
      100,
      70,
      15
     ],
     "presentation": 1,
     "presentation_rect": [
      184,
      22,
      70,
      15
     ],
     "saved_attribute_attributes": {
      "valueof": {
       "parameter_longname": "Key",
       "parameter_shortname": "Key",
       "parameter_type": 2,
       "parameter_modmode": 0,
       "parameter_enum": [
        "Follow Live",
        "C",
        "C#",
        "D",
        "D#",
        "E",
        "F",
        "F#",
        "G",
        "G#",
        "A",
        "A#",
        "B"
       ],
       "parameter_initial": [
        0
       ],
       "parameter_initial_enable": 1,
       "parameter_mmax": 12
      }
     },
     "id": "obj-11"
    }
   },
   {
    "box": {
     "maxclass": "newobj",
     "text": "prepend key",
     "numinlets": 1,
     "numoutlets": 1,
     "outlettype": [
      ""
     ],
     "patching_rect": [
      230,
      160,
      90,
      22
     ],
     "id": "obj-12"
    }
   },
   {
    "box": {
     "maxclass": "comment",
     "text": "Scale",
     "numinlets": 1,
     "numoutlets": 0,
     "fontsize": 9.0,
     "patching_rect": [
      20,
      20,
      40,
      17
     ],
     "presentation": 1,
     "presentation_rect": [
      260,
      6,
      40,
      17
     ],
     "id": "obj-13"
    }
   },
   {
    "box": {
     "maxclass": "live.menu",
     "numinlets": 1,
     "numoutlets": 3,
     "outlettype": [
      "",
      "",
      "float"
     ],
     "parameter_enable": 1,
     "varname": "Scale",
     "fontsize": 10.0,
     "patching_rect": [
      320,
      100,
      118,
      15
     ],
     "presentation": 1,
     "presentation_rect": [
      260,
      22,
      118,
      15
     ],
     "saved_attribute_attributes": {
      "valueof": {
       "parameter_longname": "Scale",
       "parameter_shortname": "Scale",
       "parameter_type": 2,
       "parameter_modmode": 0,
       "parameter_enum": [
        "Minor",
        "Phrygian",
        "Dorian",
        "Harmonic Minor",
        "Locrian",
        "Phrygian Dom.",
        "Major",
        "Lydian",
        "Mixolydian",
        "Minor Pentatonic"
       ],
       "parameter_initial": [
        0
       ],
       "parameter_initial_enable": 1,
       "parameter_mmax": 9
      }
     },
     "id": "obj-14"
    }
   },
   {
    "box": {
     "maxclass": "newobj",
     "text": "prepend scale",
     "numinlets": 1,
     "numoutlets": 1,
     "outlettype": [
      ""
     ],
     "patching_rect": [
      320,
      160,
      90,
      22
     ],
     "id": "obj-15"
    }
   },
   {
    "box": {
     "maxclass": "comment",
     "text": "Key: Follow Live = use the project's scale (Live 12) - all instances stay in the same key",
     "numinlets": 1,
     "numoutlets": 0,
     "fontsize": 9.0,
     "patching_rect": [
      20,
      20,
      424,
      17
     ],
     "presentation": 1,
     "presentation_rect": [
      8,
      40,
      424,
      17
     ],
     "id": "obj-16"
    }
   },
   {
    "box": {
     "maxclass": "comment",
     "text": "Bars",
     "numinlets": 1,
     "numoutlets": 0,
     "fontsize": 9.0,
     "patching_rect": [
      20,
      20,
      40,
      17
     ],
     "presentation": 1,
     "presentation_rect": [
      8,
      56,
      40,
      17
     ],
     "id": "obj-17"
    }
   },
   {
    "box": {
     "maxclass": "live.numbox",
     "numinlets": 1,
     "numoutlets": 2,
     "outlettype": [
      "",
      "float"
     ],
     "parameter_enable": 1,
     "varname": "Bars",
     "fontsize": 10.0,
     "patching_rect": [
      450,
      220,
      40,
      15
     ],
     "presentation": 1,
     "presentation_rect": [
      8,
      68,
      40,
      15
     ],
     "saved_attribute_attributes": {
      "valueof": {
       "parameter_longname": "Bars",
       "parameter_shortname": "Bars",
       "parameter_type": 1,
       "parameter_modmode": 0,
       "parameter_mmin": 1,
       "parameter_mmax": 16,
       "parameter_initial": [
        4
       ],
       "parameter_initial_enable": 1,
       "parameter_unitstyle": 0
      }
     },
     "id": "obj-18"
    }
   },
   {
    "box": {
     "maxclass": "newobj",
     "text": "prepend bars",
     "numinlets": 1,
     "numoutlets": 1,
     "outlettype": [
      ""
     ],
     "patching_rect": [
      450,
      260,
      90,
      22
     ],
     "id": "obj-19"
    }
   },
   {
    "box": {
     "maxclass": "comment",
     "text": "Octave",
     "numinlets": 1,
     "numoutlets": 0,
     "fontsize": 9.0,
     "patching_rect": [
      20,
      20,
      44,
      17
     ],
     "presentation": 1,
     "presentation_rect": [
      54,
      56,
      44,
      17
     ],
     "id": "obj-20"
    }
   },
   {
    "box": {
     "maxclass": "live.numbox",
     "numinlets": 1,
     "numoutlets": 2,
     "outlettype": [
      "",
      "float"
     ],
     "parameter_enable": 1,
     "varname": "Octave",
     "fontsize": 10.0,
     "patching_rect": [
      500,
      220,
      40,
      15
     ],
     "presentation": 1,
     "presentation_rect": [
      54,
      68,
      40,
      15
     ],
     "saved_attribute_attributes": {
      "valueof": {
       "parameter_longname": "Octave",
       "parameter_shortname": "Octave",
       "parameter_type": 1,
       "parameter_modmode": 0,
       "parameter_mmin": 1,
       "parameter_mmax": 6,
       "parameter_initial": [
        3
       ],
       "parameter_initial_enable": 1,
       "parameter_unitstyle": 0
      }
     },
     "id": "obj-21"
    }
   },
   {
    "box": {
     "maxclass": "newobj",
     "text": "prepend octave",
     "numinlets": 1,
     "numoutlets": 1,
     "outlettype": [
      ""
     ],
     "patching_rect": [
      500,
      260,
      90,
      22
     ],
     "id": "obj-22"
    }
   },
   {
    "box": {
     "maxclass": "comment",
     "text": "Seed (0=random)",
     "numinlets": 1,
     "numoutlets": 0,
     "fontsize": 9.0,
     "patching_rect": [
      20,
      20,
      96,
      17
     ],
     "presentation": 1,
     "presentation_rect": [
      100,
      56,
      96,
      17
     ],
     "id": "obj-23"
    }
   },
   {
    "box": {
     "maxclass": "live.numbox",
     "numinlets": 1,
     "numoutlets": 2,
     "outlettype": [
      "",
      "float"
     ],
     "parameter_enable": 1,
     "varname": "Seed",
     "fontsize": 10.0,
     "patching_rect": [
      560,
      220,
      60,
      15
     ],
     "presentation": 1,
     "presentation_rect": [
      100,
      68,
      62,
      15
     ],
     "saved_attribute_attributes": {
      "valueof": {
       "parameter_longname": "Seed",
       "parameter_shortname": "Seed",
       "parameter_type": 1,
       "parameter_modmode": 0,
       "parameter_mmin": 0,
       "parameter_mmax": 999999,
       "parameter_initial": [
        0
       ],
       "parameter_initial_enable": 1,
       "parameter_unitstyle": 0
      }
     },
     "id": "obj-24"
    }
   },
   {
    "box": {
     "maxclass": "newobj",
     "text": "prepend seed",
     "numinlets": 1,
     "numoutlets": 1,
     "outlettype": [
      ""
     ],
     "patching_rect": [
      560,
      260,
      80,
      22
     ],
     "id": "obj-25"
    }
   },
   {
    "box": {
     "maxclass": "textbutton",
     "text": "Use",
     "texton": "Use",
     "numinlets": 1,
     "numoutlets": 3,
     "outlettype": [
      "",
      "",
      "int"
     ],
     "fontsize": 9.0,
     "bgcolor": [
      0.24,
      0.24,
      0.26,
      1.0
     ],
     "bgoncolor": [
      0.55,
      0.45,
      0.85,
      1.0
     ],
     "textcolor": [
      1,
      1,
      1,
      1
     ],
     "textoncolor": [
      1,
      1,
      1,
      1
     ],
     "bordercolor": [
      0.5,
      0.5,
      0.55,
      1.0
     ],
     "rounded": 6.0,
     "varname": "UseSeed",
     "patching_rect": [
      348,
      600,
      32,
      15
     ],
     "presentation": 1,
     "presentation_rect": [
      164,
      68,
      32,
      15
     ],
     "id": "obj-26"
    }
   },
   {
    "box": {
     "maxclass": "newobj",
     "text": "t b",
     "numinlets": 1,
     "numoutlets": 1,
     "outlettype": [
      "bang"
     ],
     "patching_rect": [
      348,
      640,
      30,
      22
     ],
     "id": "obj-27"
    }
   },
   {
    "box": {
     "maxclass": "message",
     "text": "useseed",
     "numinlets": 2,
     "numoutlets": 1,
     "outlettype": [
      ""
     ],
     "patching_rect": [
      348,
      670,
      60,
      22
     ],
     "id": "obj-28"
    }
   },
   {
    "box": {
     "maxclass": "comment",
     "text": "Chords from (Melody)",
     "numinlets": 1,
     "numoutlets": 0,
     "fontsize": 9.0,
     "patching_rect": [
      20,
      20,
      120,
      17
     ],
     "presentation": 1,
     "presentation_rect": [
      204,
      56,
      120,
      17
     ],
     "id": "obj-29"
    }
   },
   {
    "box": {
     "maxclass": "umenu",
     "numinlets": 1,
     "numoutlets": 3,
     "outlettype": [
      "int",
      "",
      ""
     ],
     "items": [
      "Off"
     ],
     "fontsize": 10.0,
     "varname": "ChordTrack",
     "bgcolor": [
      0.2,
      0.2,
      0.22,
      1.0
     ],
     "textcolor": [
      1,
      1,
      1,
      1
     ],
     "patching_rect": [
      820,
      100,
      100,
      22
     ],
     "presentation": 1,
     "presentation_rect": [
      204,
      68,
      100,
      17
     ],
     "id": "obj-30"
    }
   },
   {
    "box": {
     "maxclass": "newobj",
     "text": "prepend chordtrack",
     "numinlets": 1,
     "numoutlets": 1,
     "outlettype": [
      ""
     ],
     "patching_rect": [
      820,
      140,
      110,
      22
     ],
     "id": "obj-31"
    }
   },
   {
    "box": {
     "maxclass": "textbutton",
     "text": "\u21bb",
     "texton": "\u21bb",
     "numinlets": 1,
     "numoutlets": 3,
     "outlettype": [
      "",
      "",
      "int"
     ],
     "fontsize": 11.0,
     "bgcolor": [
      0.24,
      0.24,
      0.26,
      1.0
     ],
     "bgoncolor": [
      0.55,
      0.45,
      0.85,
      1.0
     ],
     "textcolor": [
      1,
      1,
      1,
      1
     ],
     "textoncolor": [
      1,
      1,
      1,
      1
     ],
     "bordercolor": [
      0.5,
      0.5,
      0.55,
      1.0
     ],
     "rounded": 6.0,
     "varname": "RefreshTracks",
     "patching_rect": [
      632,
      600,
      16,
      17
     ],
     "presentation": 1,
     "presentation_rect": [
      306,
      68,
      16,
      17
     ],
     "id": "obj-32"
    }
   },
   {
    "box": {
     "maxclass": "newobj",
     "text": "t b",
     "numinlets": 1,
     "numoutlets": 1,
     "outlettype": [
      "bang"
     ],
     "patching_rect": [
      632,
      640,
      30,
      22
     ],
     "id": "obj-33"
    }
   },
   {
    "box": {
     "maxclass": "message",
     "text": "refresh",
     "numinlets": 2,
     "numoutlets": 1,
     "outlettype": [
      ""
     ],
     "patching_rect": [
      632,
      670,
      60,
      22
     ],
     "id": "obj-34"
    }
   },
   {
    "box": {
     "maxclass": "newobj",
     "text": "live.thisdevice",
     "numinlets": 1,
     "numoutlets": 3,
     "outlettype": [
      "bang",
      "int",
      "int"
     ],
     "patching_rect": [
      820,
      180,
      90,
      22
     ],
     "id": "obj-35"
    }
   },
   {
    "box": {
     "maxclass": "message",
     "text": "refresh",
     "numinlets": 2,
     "numoutlets": 1,
     "outlettype": [
      ""
     ],
     "patching_rect": [
      820,
      220,
      50,
      22
     ],
     "id": "obj-36"
    }
   },
   {
    "box": {
     "maxclass": "newobj",
     "text": "pattr chordtrackname",
     "numinlets": 1,
     "numoutlets": 3,
     "outlettype": [
      "",
      "",
      ""
     ],
     "parameter_enable": 1,
     "varname": "chordtrackname",
     "patching_rect": [
      960,
      140,
      130,
      22
     ],
     "saved_attribute_attributes": {
      "valueof": {
       "parameter_longname": "ChordTrackName",
       "parameter_shortname": "ChordTrackName",
       "parameter_type": 3,
       "parameter_modmode": 0,
       "parameter_invisible": 1
      }
     },
     "id": "obj-37"
    }
   },
   {
    "box": {
     "maxclass": "newobj",
     "text": "prepend restorechord",
     "numinlets": 1,
     "numoutlets": 1,
     "outlettype": [
      ""
     ],
     "patching_rect": [
      960,
      180,
      120,
      22
     ],
     "id": "obj-38"
    }
   },
   {
    "box": {
     "maxclass": "comment",
     "text": "Chord change (Chords)",
     "numinlets": 1,
     "numoutlets": 0,
     "fontsize": 9.0,
     "patching_rect": [
      20,
      20,
      112,
      17
     ],
     "presentation": 1,
     "presentation_rect": [
      328,
      56,
      112,
      17
     ],
     "id": "obj-39"
    }
   },
   {
    "box": {
     "maxclass": "live.menu",
     "numinlets": 1,
     "numoutlets": 3,
     "outlettype": [
      "",
      "",
      "float"
     ],
     "parameter_enable": 1,
     "varname": "Rate",
     "fontsize": 10.0,
     "patching_rect": [
      920,
      100,
      104,
      15
     ],
     "presentation": 1,
     "presentation_rect": [
      328,
      68,
      104,
      15
     ],
     "saved_attribute_attributes": {
      "valueof": {
       "parameter_longname": "Rate",
       "parameter_shortname": "Rate",
       "parameter_type": 2,
       "parameter_modmode": 0,
       "parameter_enum": [
        "Auto (style)",
        "Every 4 bars",
        "Every 2 bars",
        "Every bar",
        "2 per bar"
       ],
       "parameter_initial": [
        0
       ],
       "parameter_initial_enable": 1,
       "parameter_mmax": 4
      }
     },
     "id": "obj-40"
    }
   },
   {
    "box": {
     "maxclass": "newobj",
     "text": "prepend rate",
     "numinlets": 1,
     "numoutlets": 1,
     "outlettype": [
      ""
     ],
     "patching_rect": [
      920,
      160,
      90,
      22
     ],
     "id": "obj-41"
    }
   },
   {
    "box": {
     "maxclass": "live.dial",
     "numinlets": 1,
     "numoutlets": 2,
     "outlettype": [
      "",
      "float"
     ],
     "parameter_enable": 1,
     "varname": "Density",
     "showname": 1,
     "shownumber": 1,
     "patching_rect": [
      620,
      300,
      44,
      48
     ],
     "presentation": 1,
     "presentation_rect": [
      8,
      96,
      44,
      48
     ],
     "saved_attribute_attributes": {
      "valueof": {
       "parameter_longname": "Density",
       "parameter_shortname": "Density",
       "parameter_type": 0,
       "parameter_modmode": 0,
       "parameter_mmin": 0.0,
       "parameter_mmax": 100.0,
       "parameter_initial": [
        40
       ],
       "parameter_initial_enable": 1,
       "parameter_unitstyle": 0
      }
     },
     "id": "obj-42"
    }
   },
   {
    "box": {
     "maxclass": "newobj",
     "text": "prepend density",
     "numinlets": 1,
     "numoutlets": 1,
     "outlettype": [
      ""
     ],
     "patching_rect": [
      620,
      360,
      90,
      22
     ],
     "id": "obj-43"
    }
   },
   {
    "box": {
     "maxclass": "live.dial",
     "numinlets": 1,
     "numoutlets": 2,
     "outlettype": [
      "",
      "float"
     ],
     "parameter_enable": 1,
     "varname": "Variation",
     "showname": 1,
     "shownumber": 1,
     "patching_rect": [
      680,
      300,
      44,
      48
     ],
     "presentation": 1,
     "presentation_rect": [
      58,
      96,
      44,
      48
     ],
     "saved_attribute_attributes": {
      "valueof": {
       "parameter_longname": "Variation",
       "parameter_shortname": "Variation",
       "parameter_type": 0,
       "parameter_modmode": 0,
       "parameter_mmin": 0.0,
       "parameter_mmax": 100.0,
       "parameter_initial": [
        30
       ],
       "parameter_initial_enable": 1,
       "parameter_unitstyle": 0
      }
     },
     "id": "obj-44"
    }
   },
   {
    "box": {
     "maxclass": "newobj",
     "text": "prepend variation",
     "numinlets": 1,
     "numoutlets": 1,
     "outlettype": [
      ""
     ],
     "patching_rect": [
      680,
      360,
      90,
      22
     ],
     "id": "obj-45"
    }
   },
   {
    "box": {
     "maxclass": "live.dial",
     "numinlets": 1,
     "numoutlets": 2,
     "outlettype": [
      "",
      "float"
     ],
     "parameter_enable": 1,
     "varname": "Complexity",
     "showname": 1,
     "shownumber": 1,
     "patching_rect": [
      740,
      300,
      44,
      48
     ],
     "presentation": 1,
     "presentation_rect": [
      108,
      96,
      44,
      48
     ],
     "saved_attribute_attributes": {
      "valueof": {
       "parameter_longname": "Complexity",
       "parameter_shortname": "Complexity",
       "parameter_type": 0,
       "parameter_modmode": 0,
       "parameter_mmin": 0.0,
       "parameter_mmax": 100.0,
       "parameter_initial": [
        40
       ],
       "parameter_initial_enable": 1,
       "parameter_unitstyle": 0
      }
     },
     "id": "obj-46"
    }
   },
   {
    "box": {
     "maxclass": "newobj",
     "text": "prepend complexity",
     "numinlets": 1,
     "numoutlets": 1,
     "outlettype": [
      ""
     ],
     "patching_rect": [
      740,
      360,
      90,
      22
     ],
     "id": "obj-47"
    }
   },
   {
    "box": {
     "maxclass": "textbutton",
     "text": "Generate",
     "texton": "Generate",
     "numinlets": 1,
     "numoutlets": 3,
     "outlettype": [
      "",
      "",
      "int"
     ],
     "fontsize": 12.0,
     "bgcolor": [
      0.24,
      0.24,
      0.26,
      1.0
     ],
     "bgoncolor": [
      0.55,
      0.45,
      0.85,
      1.0
     ],
     "textcolor": [
      1,
      1,
      1,
      1
     ],
     "textoncolor": [
      1,
      1,
      1,
      1
     ],
     "bordercolor": [
      0.5,
      0.5,
      0.55,
      1.0
     ],
     "rounded": 6.0,
     "varname": "GenerateButton",
     "patching_rect": [
      348,
      600,
      130,
      36
     ],
     "presentation": 1,
     "presentation_rect": [
      164,
      100,
      130,
      36
     ],
     "id": "obj-48"
    }
   },
   {
    "box": {
     "maxclass": "newobj",
     "text": "t b",
     "numinlets": 1,
     "numoutlets": 1,
     "outlettype": [
      "bang"
     ],
     "patching_rect": [
      348,
      640,
      30,
      22
     ],
     "id": "obj-49"
    }
   },
   {
    "box": {
     "maxclass": "textbutton",
     "text": "Vary",
     "texton": "Vary",
     "numinlets": 1,
     "numoutlets": 3,
     "outlettype": [
      "",
      "",
      "int"
     ],
     "fontsize": 12.0,
     "bgcolor": [
      0.24,
      0.24,
      0.26,
      1.0
     ],
     "bgoncolor": [
      0.55,
      0.45,
      0.85,
      1.0
     ],
     "textcolor": [
      1,
      1,
      1,
      1
     ],
     "textoncolor": [
      1,
      1,
      1,
      1
     ],
     "bordercolor": [
      0.5,
      0.5,
      0.55,
      1.0
     ],
     "rounded": 6.0,
     "varname": "VaryButton",
     "patching_rect": [
      620,
      600,
      80,
      36
     ],
     "presentation": 1,
     "presentation_rect": [
      300,
      100,
      80,
      36
     ],
     "id": "obj-50"
    }
   },
   {
    "box": {
     "maxclass": "newobj",
     "text": "t b",
     "numinlets": 1,
     "numoutlets": 1,
     "outlettype": [
      "bang"
     ],
     "patching_rect": [
      620,
      640,
      30,
      22
     ],
     "id": "obj-51"
    }
   },
   {
    "box": {
     "maxclass": "message",
     "text": "vary",
     "numinlets": 2,
     "numoutlets": 1,
     "outlettype": [
      ""
     ],
     "patching_rect": [
      620,
      670,
      60,
      22
     ],
     "id": "obj-52"
    }
   },
   {
    "box": {
     "maxclass": "live.button",
     "numinlets": 1,
     "numoutlets": 1,
     "outlettype": [
      "bang"
     ],
     "parameter_enable": 1,
     "varname": "GenerateMap",
     "patching_rect": [
      700,
      704,
      18,
      18
     ],
     "presentation": 1,
     "presentation_rect": [
      390,
      104,
      16,
      16
     ],
     "saved_attribute_attributes": {
      "valueof": {
       "parameter_longname": "Generate",
       "parameter_shortname": "Generate",
       "parameter_type": 2,
       "parameter_modmode": 0,
       "parameter_enum": [
        "off",
        "on"
       ],
       "parameter_mmax": 1,
       "parameter_initial": [
        0
       ],
       "parameter_initial_enable": 0
      }
     },
     "id": "obj-53"
    }
   },
   {
    "box": {
     "maxclass": "live.button",
     "numinlets": 1,
     "numoutlets": 1,
     "outlettype": [
      "bang"
     ],
     "parameter_enable": 1,
     "varname": "VaryMap",
     "patching_rect": [
      700,
      704,
      18,
      18
     ],
     "presentation": 1,
     "presentation_rect": [
      414,
      104,
      16,
      16
     ],
     "saved_attribute_attributes": {
      "valueof": {
       "parameter_longname": "Vary",
       "parameter_shortname": "Vary",
       "parameter_type": 2,
       "parameter_modmode": 0,
       "parameter_enum": [
        "off",
        "on"
       ],
       "parameter_mmax": 1,
       "parameter_initial": [
        0
       ],
       "parameter_initial_enable": 0
      }
     },
     "id": "obj-54"
    }
   },
   {
    "box": {
     "maxclass": "comment",
     "text": "Gen",
     "numinlets": 1,
     "numoutlets": 0,
     "fontsize": 9.0,
     "patching_rect": [
      20,
      20,
      26,
      17
     ],
     "presentation": 1,
     "presentation_rect": [
      386,
      121,
      26,
      17
     ],
     "id": "obj-55"
    }
   },
   {
    "box": {
     "maxclass": "comment",
     "text": "Vary",
     "numinlets": 1,
     "numoutlets": 0,
     "fontsize": 9.0,
     "patching_rect": [
      20,
      20,
      30,
      17
     ],
     "presentation": 1,
     "presentation_rect": [
      410,
      121,
      30,
      17
     ],
     "id": "obj-56"
    }
   },
   {
    "box": {
     "maxclass": "comment",
     "text": "WAITING: gen.js not loaded (put it next to the .amxd)",
     "numinlets": 1,
     "numoutlets": 0,
     "fontsize": 9.0,
     "patching_rect": [
      300,
      440,
      400,
      20
     ],
     "presentation": 1,
     "presentation_rect": [
      8,
      150,
      424,
      17
     ],
     "id": "obj-57"
    }
   },
   {
    "box": {
     "maxclass": "newobj",
     "text": "loadbang",
     "numinlets": 1,
     "numoutlets": 1,
     "outlettype": [
      "bang"
     ],
     "patching_rect": [
      300,
      340,
      60,
      22
     ],
     "id": "obj-58"
    }
   },
   {
    "box": {
     "maxclass": "message",
     "text": "ping",
     "numinlets": 2,
     "numoutlets": 1,
     "outlettype": [
      ""
     ],
     "patching_rect": [
      300,
      370,
      40,
      22
     ],
     "id": "obj-59"
    }
   }
  ],
  "lines": [
   {
    "patchline": {
     "source": [
      "obj-1",
      0
     ],
     "destination": [
      "obj-2",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-5",
      0
     ],
     "destination": [
      "obj-6",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-6",
      0
     ],
     "destination": [
      "obj-3",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-8",
      0
     ],
     "destination": [
      "obj-9",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-9",
      0
     ],
     "destination": [
      "obj-3",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-11",
      0
     ],
     "destination": [
      "obj-12",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-12",
      0
     ],
     "destination": [
      "obj-3",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-14",
      0
     ],
     "destination": [
      "obj-15",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-15",
      0
     ],
     "destination": [
      "obj-3",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-18",
      0
     ],
     "destination": [
      "obj-19",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-19",
      0
     ],
     "destination": [
      "obj-3",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-21",
      0
     ],
     "destination": [
      "obj-22",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-22",
      0
     ],
     "destination": [
      "obj-3",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-24",
      0
     ],
     "destination": [
      "obj-25",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-25",
      0
     ],
     "destination": [
      "obj-3",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-3",
      2
     ],
     "destination": [
      "obj-24",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-26",
      0
     ],
     "destination": [
      "obj-27",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-27",
      0
     ],
     "destination": [
      "obj-28",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-28",
      0
     ],
     "destination": [
      "obj-3",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-30",
      0
     ],
     "destination": [
      "obj-31",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-31",
      0
     ],
     "destination": [
      "obj-3",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-3",
      1
     ],
     "destination": [
      "obj-30",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-32",
      0
     ],
     "destination": [
      "obj-33",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-33",
      0
     ],
     "destination": [
      "obj-34",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-34",
      0
     ],
     "destination": [
      "obj-3",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-35",
      0
     ],
     "destination": [
      "obj-36",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-36",
      0
     ],
     "destination": [
      "obj-3",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-3",
      3
     ],
     "destination": [
      "obj-37",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-37",
      0
     ],
     "destination": [
      "obj-38",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-38",
      0
     ],
     "destination": [
      "obj-3",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-40",
      0
     ],
     "destination": [
      "obj-41",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-41",
      0
     ],
     "destination": [
      "obj-3",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-42",
      0
     ],
     "destination": [
      "obj-43",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-43",
      0
     ],
     "destination": [
      "obj-3",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-44",
      0
     ],
     "destination": [
      "obj-45",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-45",
      0
     ],
     "destination": [
      "obj-3",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-46",
      0
     ],
     "destination": [
      "obj-47",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-47",
      0
     ],
     "destination": [
      "obj-3",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-48",
      0
     ],
     "destination": [
      "obj-49",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-49",
      0
     ],
     "destination": [
      "obj-3",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-50",
      0
     ],
     "destination": [
      "obj-51",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-51",
      0
     ],
     "destination": [
      "obj-52",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-52",
      0
     ],
     "destination": [
      "obj-3",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-53",
      0
     ],
     "destination": [
      "obj-49",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-54",
      0
     ],
     "destination": [
      "obj-52",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-3",
      0
     ],
     "destination": [
      "obj-57",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-58",
      0
     ],
     "destination": [
      "obj-59",
      0
     ]
    }
   },
   {
    "patchline": {
     "source": [
      "obj-59",
      0
     ],
     "destination": [
      "obj-3",
      0
     ]
    }
   }
  ],
  "autosave": 0
 }
}