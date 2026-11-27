var fs=require("fs"),vm=require("vm");
function load(f){var c={module:{exports:{}},post:function(){},error:console.error,JSON:JSON,Math:Math};vm.createContext(c);vm.runInContext(fs.readFileSync(__dirname+"/"+f,"utf8"),c);return c.module.exports;}
var C=load("../gen.js"), M=load("../gen.js"), fail=0;
function check(c,m){if(!c){fail++; if(fail<25)console.log("FAIL: "+m);}}
var scales=[{r:9,iv:[0,2,3,5,7,8,10],n:"A minor"},{r:2,iv:[0,1,3,5,7,8,10],n:"D phrygian"},{r:0,iv:[0,2,4,5,7,9,11],n:"C major"},{r:11,iv:[0,3,5,7,10],n:"B pent"},{r:4,iv:[0,2,3,5,7,8,11],n:"E harm"}];
var detectOK=0,detectAll=0;
C.CSTYLES.forEach(function(st,si){scales.forEach(function(sc){[0,1,2,3,4].forEach(function(ri){[1,4,8].forEach(function(bars){
 for(var seed=1;seed<=8;seed++){
  var dens=(seed%3)/2, cx=((seed+1)%3)/2;
  var r=C.composeChords({root:sc.r,intervals:sc.iv,style:si,bars:bars,rate:C.RATES[ri],density:dens,complexity:cx,variation:.5,octave:3,seed:seed});
  var tag=st.name+"/"+sc.n+"/r"+ri+"/b"+bars+"/s"+seed;
  check(r.notes.length>0,tag+" empty");
  check(r.chords[0].deg===0,tag+" first chord not i");
  var bad=0;
  r.notes.forEach(function(n){
    check(n.pitch>=0&&n.pitch<=127&&n.velocity>=1&&n.velocity<=127,tag+" range");
    check(n.start_time>=0&&n.duration>0&&n.start_time+n.duration<=bars*4+1e-6,tag+" timing "+n.start_time+"+"+n.duration);
    if(sc.iv.indexOf(((n.pitch-sc.r)%12+12)%12)<0) bad++;
  });
  var hasCluster=r.chords.some(function(c){return c.type==="cluster";});
  if(!hasCluster) check(bad===0,tag+" out-of-scale notes "+bad);
  check(r.names.every(function(x){return x.indexOf("?")<0;}),tag+" unnamed "+r.names.join(" "));
  // MelodyGen sees the same chords
  if(!hasCluster){var ch=M.chordsPerBeat(r.notes,0,bars*4,bars*4);
   var nC=r.chords.length, beatsPer=bars*4/nC;
   for(var k=0;k<nC;k++){var b=Math.floor(k*beatsPer); detectAll++;
     var root=r.names[k].replace(/^([A-G]#?).*/,"$1"); if(ch&&ch[b]&&ch[b].name.indexOf(root)===0)detectOK++;}}
 }});});});});
// voice leading: average top-voice jump small for Melodic Techno hold
var r=C.composeChords({root:9,intervals:scales[0].iv,style:4,bars:8,rate:1,density:0,complexity:.4,variation:0,octave:3,seed:9});
console.log("Melodic Techno A minor:",r.names.join(" "));
["Dark Techno","Ambient","Industrial","Acid"].forEach(function(n,i){var x=C.composeChords({root:9,intervals:scales[0].iv,style:[0,1,2,3][i],bars:8,rate:0,density:.3,complexity:.5,variation:.3,octave:3,seed:7});console.log(n+":",x.names.join(" "),"|",x.notes.length,"notes");});
var a=JSON.stringify(C.composeChords({root:9,intervals:scales[0].iv,style:0,bars:4,rate:0,density:.3,complexity:.4,variation:.2,octave:3,seed:5}));
var b=JSON.stringify(C.composeChords({root:9,intervals:scales[0].iv,style:0,bars:4,rate:0,density:.3,complexity:.4,variation:.2,octave:3,seed:5}));
check(a===b,"determinism");
console.log("MelodyGen root detection (informative):",detectOK+"/"+detectAll);
console.log(fail?fail+" FAILURES":"CHORDGEN OK");process.exit(fail?1:0);
