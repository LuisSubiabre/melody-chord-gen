var fs = require("fs"), vm = require("vm");
var src = fs.readFileSync(__dirname + "/../gen.js", "utf8");
var ctx = { arrayfromargs:function(a){return [].slice.call(a)}, module: { exports: {} }, post: console.log, error: console.error, JSON: JSON, Math: Math };
vm.createContext(ctx);
vm.runInContext(src, ctx);
var M = ctx.module.exports;

var fail = 0;
function check(c, msg) { if (!c) { fail++; console.log("FAIL: " + msg); } }

var scales = [
    { root: 9, iv: [0,2,3,5,7,8,10], n: "A minor" },
    { root: 2, iv: [0,1,3,5,7,8,10], n: "D phrygian" },
    { root: 11, iv: [0,3,5,7,10], n: "B min pent" },
    { root: 6, iv: [0,2,4,5,7,9,11], n: "F# major" }
];

M.STYLES.forEach(function (st, si) {
    scales.forEach(function (sc) {
        [0, 0.5, 1].forEach(function (dens) {
            [2, 4, 8].forEach(function (bars) {
                for (var seed = 1; seed <= 20; seed++) {
                    var notes = M.composeMelody({ root: sc.root, intervals: sc.iv, style: si, bars: bars,
                        density: dens, variation: 0.4, octave: 2, seed: seed });
                    var tag = st.name + "/" + sc.n + "/d" + dens + "/b" + bars + "/s" + seed;
                    check(notes.length > 0, tag + " empty");
                    var inScale = 0, last = -1;
                    notes.forEach(function (n) {
                        check(n.pitch >= 0 && n.pitch <= 127, tag + " pitch range " + n.pitch);
                        check(n.velocity >= 1 && n.velocity <= 127, tag + " vel");
                        check(n.duration > 0 && n.start_time >= 0 && n.start_time + n.duration <= bars * 4 + 1e-6, tag + " timing " + n.start_time + "+" + n.duration);
                        if (sc.iv.indexOf(((n.pitch - sc.root) % 12 + 12) % 12) >= 0) inScale++;
                    });
                    if (st.tension === 0) check(inScale === notes.length, tag + " out of scale");
                    else check(inScale / notes.length >= 0.5, tag + " too many out-of-scale " + inScale + "/" + notes.length);
                    if (!st.overlap) {
                        for (var i = 1; i < notes.length; i++) {
                            check(notes[i].start_time >= notes[i-1].start_time + notes[i-1].duration - 1e-6, tag + " overlap at " + notes[i].start_time);
                            check(notes[i].start_time > notes[i-1].start_time, tag + " same start");
                        }
                    }
                }
            });
        });
    });
});

// determinism
var a = JSON.stringify(M.composeMelody({ root: 9, intervals: scales[0].iv, style: 0, bars: 4, density: .5, variation: .3, octave: 2, seed: 42 }));
var b = JSON.stringify(M.composeMelody({ root: 9, intervals: scales[0].iv, style: 0, bars: 4, density: .5, variation: .3, octave: 2, seed: 42 }));
var c = JSON.stringify(M.composeMelody({ root: 9, intervals: scales[0].iv, style: 0, bars: 4, density: .5, variation: .3, octave: 2, seed: 43 }));
check(a === b, "seed not deterministic");
check(a !== c, "different seeds identical");

// extreme octaves
[0, 6].forEach(function (oc) {
    M.STYLES.forEach(function (st, si) {
        var n = M.composeMelody({ root: 11, intervals: scales[0].iv, style: si, bars: 4, density: 1, variation: 1, octave: oc, seed: 7 });
        n.forEach(function (x) { check(x.pitch >= 0 && x.pitch <= 127, "extreme octave " + oc + " " + x.pitch); });
    });
});

// sample print
M.STYLES.forEach(function (st, si) {
    var n = M.composeMelody({ root: 9, intervals: scales[0].iv, style: si, bars: 2, density: .5, variation: .3, octave: 2, seed: 5 });
    console.log(st.name + ": " + n.length + " notes, first 8: " + n.slice(0, 8).map(function (x) { return x.pitch + "@" + x.start_time; }).join(" "));
});
console.log(fail ? fail + " FAILURES" : "ALL OK");
process.exit(fail ? 1 : 0);
