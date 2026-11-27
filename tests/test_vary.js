var fs=require("fs"),vm=require("vm");var c={module:{exports:{}},post(){},JSON,Math};vm.createContext(c);vm.runInContext(fs.readFileSync(__dirname+"/../gen.js","utf8"),c);var G=c.module.exports,fail=0;
function check(x,m){if(!x){fail++;if(fail<10)console.log("FAIL "+m);}}
var sc={root:9,iv:[0,2,3,5,7,8,10]};
for(var s=1;s<=200;s++){
  var st=s%5, mel=G.composeMelody({root:9,intervals:sc.iv,style:st,bars:4,density:.6,variation:.3,octave:2,seed:s});
  var r=c.makeRng?null:null;
  var rng=(function(seed){var x=seed;return function(){x=(x*16807)%2147483647;return (x-1)/2147483646;};})(s*7+3);
  var v=G.varyMelody(mel,sc,.8,rng,16,null);
  v.notes.forEach(function(n){check(n.pitch>=0&&n.pitch<=127&&n.duration>0&&n.start_time>=0&&n.start_time<16,"range");
    if(G.STYLES[st].tension===0) check(sc.iv.indexOf(((n.pitch-9)%12+12)%12)>=0,"vary out of scale "+n.pitch);});
  var ch=G.composeChords({root:9,intervals:sc.iv,style:st,bars:4,rate:0,density:.5,complexity:.5,variation:.2,octave:3,seed:s});
  var vc=G.varyChords(ch.notes,.9,rng);
  // pitch classes per start time unchanged
  function pcsBy(ns){var m={};ns.forEach(function(n){var k=n.start_time.toFixed(3);(m[k]=m[k]||{})[n.pitch%12]=1;});var o={};for(var k in m)o[k]=Object.keys(m[k]).sort().join(",");return JSON.stringify(o);}
  check(pcsBy(ch.notes)===pcsBy(vc.notes),"vary chords changed harmony s"+s);
}
console.log(fail?fail+" FAILURES":"VARY OK");process.exit(fail?1:0);
