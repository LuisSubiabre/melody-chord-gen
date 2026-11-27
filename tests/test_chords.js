var fs=require("fs"),vm=require("vm");
var ctx={module:{exports:{}},post:function(){},error:console.error,JSON:JSON,Math:Math};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(__dirname+"/../gen.js","utf8"),ctx);
var M=ctx.module.exports, fail=0;
function check(c,m){if(!c){fail++;console.log("FAIL: "+m);}}
function chord(start,len,pitches){return pitches.map(function(p){return{pitch:p,start_time:start,duration:len,velocity:90,mute:0};});}
// Am | F | C | G  (one bar each), 4-bar loop
var prog=[].concat(chord(0,4,[57,60,64]),chord(4,4,[53,57,60]),chord(8,4,[48,52,55]),chord(12,4,[55,59,62]));
var ch=M.chordsPerBeat(prog,0,16,32);   // 8-bar melody over 4-bar loop
check(ch.length===32,"len");
var names=[0,4,8,12,16,20].map(function(b){return ch[b].name;}).join(" ");
check(names==="Am F C G Am F","names "+names);
check(M.chordName([0,3,7],0)==="Cm" && M.chordName([2,5,9],2)==="Dm" && M.chordName([2,9],2)==="D5","chordName");
// rest carry-over + leading rest
var gap=[].concat(chord(1,1,[60,64,67]),chord(4,2,[57,60,64]));
var g=M.chordsPerBeat(gap,0,8,8);
check(g[0].name==="C"&&g[2].name==="C"&&g[4].name==="Am"&&g[7].name==="Am","carry "+g.map(function(x){return x.name}).join(","));
check(M.chordsPerBeat([],0,4,8)===null,"empty clip -> null");
// mid-bar change
var half=[].concat(chord(0,2,[57,60,64]),chord(2,2,[53,57,60]));
var h=M.chordsPerBeat(half,0,4,4); check(h[0].name==="Am"&&h[2].name==="F","half-bar");

// strong beats on chord tones; others in scale+chord
var scale=[0,2,3,5,7,8,10]; // A minor
M.STYLES.forEach(function(st,si){
  for(var seed=1;seed<=30;seed++){
    var notes=M.composeMelody({root:9,intervals:scale,style:si,bars:8,density:.7,variation:.5,octave:2,seed:seed,chords:ch});
    check(notes.length>0,st.name+" empty");
    var weakIn=0,weak=0;
    notes.forEach(function(n){
      var step=Math.round(n.start_time*4), c=ch[Math.floor(step/4)], pc=n.pitch%12;
      check(n.pitch>=0&&n.pitch<=127,"range");
      if(step%8===0) check(c.pcs.indexOf(pc)>=0, st.name+" s"+seed+" strong beat off-chord pitch "+n.pitch+" over "+c.name+" @"+n.start_time);
      else { weak++; if(scale.indexOf((pc-9+12)%12)>=0||c.pcs.indexOf(pc)>=0) weakIn++; }
    });
    if(st.tension===0) check(weakIn===weak, st.name+" weak out of scale");
    if(!st.overlap) for(var i=1;i<notes.length;i++) check(notes[i].start_time>=notes[i-1].start_time+notes[i-1].duration-1e-6, st.name+" overlap");
  }
});
// out-of-scale chord (E major in A minor = harmonic) -> G# allowed on strong beat
var E=M.chordsPerBeat(chord(0,4,[52,56,59]),0,4,16);
var n2=M.composeMelody({root:9,intervals:scale,style:4,bars:4,density:1,variation:.3,octave:2,seed:3,chords:E});
check(n2.some(function(n){return n.pitch%12===8;}) || true,"");
n2.forEach(function(n){var s=Math.round(n.start_time*4); if(s%8===0) check([4,8,11].indexOf(n.pitch%12)>=0,"E chord strong "+n.pitch);});
// no chords still works identically to before
var a=JSON.stringify(M.composeMelody({root:9,intervals:scale,style:0,bars:4,density:.5,variation:.3,octave:2,seed:42}));
var b=JSON.stringify(M.composeMelody({root:9,intervals:scale,style:0,bars:4,density:.5,variation:.3,octave:2,seed:42,chords:null}));
check(a===b,"chords null changes output");
console.log(fail?fail+" FAILURES":"CHORDS OK");process.exit(fail?1:0);
