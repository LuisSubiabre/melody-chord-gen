var fs=require("fs"),vm=require("vm");
function makeSet(trackNames){
  var clips={}, log=[], ids={};
  trackNames.forEach(function(n,i){ids["live_set tracks "+i]=100+i;});
  function norm(p,dev){
    if(/^id /.test(p)){var n=Number(p.slice(3));for(var k in ids)if(ids[k]===n)return k;return "";}
    if(p==="this_device")return dev;
    if(p==="live_set view selected_scene")return "live_set scenes 2";
    var m=p.match(/^(.*) canonical_parent$/);if(m){var x=m[1].split(" ");return x.slice(0,-2).join(" ");}
    return p;}
  function api(dev){
    function LiveAPI(p){p=norm(p||"",dev);this.path='"'+p+'"';this.unquotedpath=p;this.id=String(ids[p]||(p?7:0));}
    LiveAPI.prototype.getcount=function(p){return p==="tracks"?trackNames.length:8;};
    LiveAPI.prototype.get=function(p){var u=this.unquotedpath,m;
      if(p==="root_note")return[2];if(p==="scale_intervals")return[0,2,3,5,7,8,10];if(p==="scale_name")return["Minor"];
      if(p==="has_midi_input")return[1];
      if(p==="name"){m=u.match(/tracks (\d+)$/);return trackNames[Number(m[1])].split(" ");}
      if(p==="playing_slot_index")return[-1];
      if(p==="has_clip")return[clips[u]?1:0];
      if(p==="loop_start")return[0];
      if(p==="loop_end"){m=u.replace(/ clip$/,"");return[clips[m]?clips[m].len:4];}
      return[0];};
    LiveAPI.prototype.set=function(k,v){var s=this.unquotedpath.replace(/ clip$/,"");if(k==="loop_end"&&clips[s])clips[s].len=v;if(k==="name"&&clips[s])clips[s].name=v;};
    LiveAPI.prototype.call=function(f,a,b,c,d){var s=this.unquotedpath.replace(/ clip$/,"");
      if(f==="create_clip")clips[s]={len:a,notes:[],name:""};
      if(f==="remove_notes_extended")clips[s].notes=[];
      if(f==="add_new_notes")clips[s].notes=clips[s].notes.concat(JSON.parse(a).notes);
      if(f==="get_notes_extended")return JSON.stringify({notes:clips[s].notes.map(function(n,i){var o=JSON.parse(JSON.stringify(n));o.note_id=i+1;return o;})});};
    return LiveAPI;}
  function device(dev){
    var out={status:[],menu:[],seedbox:[],pattr:[]};
    var ctx={LiveAPI:api(dev),arrayfromargs:function(a){return [].slice.call(a);},
      outlet:function(n){var a=[].slice.call(arguments,1);[out.status,out.menu,out.seedbox,out.pattr][n].push(a.join(" "));},
      post:function(){},error:function(){},JSON:JSON,Math:Math};
    vm.createContext(ctx);vm.runInContext(fs.readFileSync(__dirname+"/../gen.js","utf8"),ctx);
    return {run:function(c){vm.runInContext(c,ctx);return out.status[out.status.length-1];},out:out};}
  return {clips:clips,device:device};}

var fail=0;function check(c,m){if(!c){fail++;console.log("FAIL: "+m);}else console.log("ok   "+m);}
var set=makeSet(["Pure LoFi","My Chords"]);
var chordsDev=set.device("live_set tracks 1 devices 0");
var melDev=set.device("live_set tracks 0 devices 0");

var st=chordsDev.run("ping(); mode(1); style(4); bars(4); bang();");
check(/^set OK seed \d+: /.test(st),"chords mode writes, status shows seed: "+st);
var cclip=set.clips["live_set tracks 1 clip_slots 2"];
check(cclip&&cclip.notes.length>0&&/\| seed \d+$/.test(cclip.name),"chord clip in own track, scene 3, name has seed: "+(cclip&&cclip.name));
var seedUsed=Number(cclip.name.match(/seed (\d+)/)[1]);
chordsDev.run("useseed();");
check(chordsDev.out.seedbox[0]==String(seedUsed),"Use sends last seed to the Seed box");
var before=JSON.stringify(cclip.notes);
chordsDev.run("seed("+seedUsed+"); bang();");
check(JSON.stringify(set.clips["live_set tracks 1 clip_slots 2"].notes)===before,"same seed reproduces the same chords");
st=chordsDev.run("variation(80); vary();");
check(/^set varied: \d+ of \d+/.test(st)&&JSON.stringify(set.clips["live_set tracks 1 clip_slots 2"].notes)!==before,"Vary changes chord clip: "+st);

st=melDev.run("refresh(); chordtrack(2); bars(4); seed(77); bang();");
check(/^set OK seed 77: over /.test(st),"melody follows chord track: "+st);
check(melDev.out.pattr.slice(-1)[0]==="set My Chords","chord track name sent to pattr for saving");
var mclip=set.clips["live_set tracks 0 clip_slots 2"]; var mBefore=JSON.stringify(mclip.notes);
st=melDev.run("variation(60); vary();");
check(/^set varied/.test(st)&&JSON.stringify(set.clips["live_set tracks 0 clip_slots 2"].notes)!==mBefore,"Vary changes melody: "+st);

// reload: new device instance, Live restores pattr (before or after the track list refresh)
var reloaded=set.device("live_set tracks 0 devices 0");
reloaded.run("restorechord('My','Chords'); refresh();");
check(reloaded.out.menu.slice(-1)[0]==="set 2","restored before refresh -> menu shows 'My Chords'");
var reloaded2=set.device("live_set tracks 0 devices 0");
reloaded2.run("refresh(); restorechord('My','Chords');");
check(reloaded2.out.menu.slice(-1)[0]==="set 2","restored after refresh -> menu shows 'My Chords'");
st=reloaded2.run("bang();"); check(/over /.test(st),"restored chord track is used: "+st);
var r3=set.device("live_set tracks 0 devices 0"); r3.run("restorechord('-'); refresh();");
check(r3.out.menu.slice(-1)[0]==="set 0","saved Off stays Off");
st=set.device("live_set tracks 0 devices 0").run("vary();");
check(/ERROR|varied/.test(st),"vary on existing clip from fresh instance: "+st);
var empty=makeSet(["A"]).device("live_set tracks 0 devices 0");
check(/ERROR: no clip to vary/.test(empty.run("vary();")),"vary without clip gives a clear error");
console.log(fail?fail+" FAILURES":"LIVE GEN OK");process.exit(fail?1:0);
