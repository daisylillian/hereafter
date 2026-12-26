/* ================= SAVED WORK · MY WORK ================= */
/* "Save or move my work": every lf-, lf3- … lf9- key saved to one file (or copied as text), brought back in with a
   preview of what will change, and the last import undone. Its own piece, not a stage patch.
   Entry points carry data-sw-open: the bookplate (stage9.js, bind9), the Settings panel (Reading preferences), How to use.
   Clicks: data-sw="…" and data-sw-open; radios: data-swr. Keys of its own: lf-ver (savedwork-version.js),
   lf-sw-undo (the safety copy of the last import) and lf-sw-return (read once, after a reload). */
const SW_FORMAT=1,SW_APP="hereafter",SW_MAXFILE=5e6,SW_MAXKEYS=5000,SW_MAXVAL=2e6;
const swAllowed=k=>typeof k==="string"&&/^lf[3-9]?-./.test(k)&&!/^lf-(sw-|ver$)/.test(k);
const SW_CATS=[["notes","Notes and drafts"],["quotes","Saved quotations and extracts"],["ticks","Ticks and progress"],["scores","Scores and best results"],["secrets","Secrets and collections"],["settings","Settings and bookmarks"],["class","Classroom tools (for teachers)"],["other","Other saved items"]];
/* each key: [category, how two different values are combined]. Kinds: text (the pupil chooses), set, days, mine, myx,
   obj (sub-keys joined; a clash follows the pupil's choice), chk (ticks: either), objmax, hi, lo, frac, fours, flag ("1" wins) */
/* lf10-trail (Your trail, stage 11) is sessionStorage (this tab only) and is deliberately not saved work */
const SW_EXACT={
 "lf-mine":["quotes","mine"],"lf-myx":["quotes","myx"],
 "lf-seen":["ticks","set"],"lf-conf":["ticks","obj"],"lf-kc-9":["ticks","obj"],"lf-kc-10":["ticks","obj"],"lf7-chk":["ticks","chk"],
 "lf5-fulfilled":["ticks","set"],"lf5-days":["ticks","days"],"lf6-seen":["ticks","set"],"lf4-cxseen":["ticks","set"],"lf4-cxconf":["ticks","obj"],
 "lf-best":["scores","hi"],"lf-bz":["scores","hi"],"lf3-equiv-best":["scores","hi"],"lf3-moreless-best":["scores","hi"],
 "lf3-layon-best":["scores","lo"],"lf8-gw-best":["scores","lo"],"lf4-cxbest":["scores","objmax"],
 "lf-eggs":["secrets","set"],"lf9-yr":["secrets","set"],"lf-props":["secrets","set"],"lf3-fam":["secrets","set"],"lf-witch":["secrets","flag"],"lf5-cq":["secrets","text"],
 "lf9-soon":["notes","text"],"lf9-three":["ticks","three"],"lf9-reach":["ticks","hi"],"lf3-clf":["class","text"],"lf3-clim":["class","text"],"lf3-dnt":["class","text"],"lf3-names":["class","text"]};
const SW_SETTINGS=new Set(["lf-size","lf-calm","lf-candle","lf-ov","lf-ov-a","lf-spacing","lf-contrast","lf-big","lf-theme","lf-clear","lf-ruler","lf-witch-on","lf-depth","lf-year","lf-rgl","lf-rcol","lf-kfocus","lf-last","lf-read","lf5-hs","lf6-rs","lf6-lv","lf9-ko","lf9-ribbon","lf9-first","lf9-cn","lf4-cxsub","lf4-cxmode","lf4-cxcur","lf4-cxgame","lf8-tool","lf7-on","lf7-last","lf7-aim","lf7-tier","lf7-help","lf7-x","lf7-focus","lf7-round","lf7-plan"]);
const SW_PAT=[
 [/^lf-x-.*-ck\d+$/,"ticks","flag"],[/^lf-aock-/,"ticks","flag"],[/^lf8-pb-/,"ticks","flag"],
 [/^lf-x-/,"notes","text"],[/^lf-plan-/,"notes","text"],[/^lf-dec-/,"notes","text"],[/^lf4-cxw-/,"notes","text"],[/^lf7-n-/,"notes","text"],[/^lf8-fixta-/,"notes","text"],
 [/^lf-wgbest-/,"scores","hi"],[/^lf3-(diagnose|banquet)-best-/,"scores","hi"],[/^lf3-pairs-best-/,"scores","lo"],[/^lf3-[a-z0-9]+-bs$/,"scores","hi"],
 [/^lf8-fix-/,"scores","frac"],[/^lf8-fours-/,"scores","fours"],
 [/^lf3-lv-/,"settings","text"],
 [/^lf-[0-9a-z_]+-(m|i|f|a|l|solo)$/,"notes","text"]];   /* explosion lens notes: lf-<quotation id>-<lens>; keep last */
/* values the page writes for itself at start-up: on this device they count as "not set", so a file's choice wins */
const SW_DEFAULTS={"lf-size":"m","lf-calm":"0","lf-candle":"0","lf-ov":"off","lf-ov-a":"45","lf-spacing":"normal","lf-contrast":"0","lf-big":"0","lf-theme":"auto","lf-ruler":"0","lf-depth":"1","lf-year":"10","lf-clear":"0","lf-rcol":"0","lf-witch-on":"0"};
/* the JSON each key needs, as its reader in src/ uses it: [container, test for one entry]. Container: a = array, o = object, x = the whole value, s = the raw string (not JSON).
   Looked up by key, then by kind. A file value of the wrong shape is left out (it would stop the page loading). "" (a cleared box) is always fine. */
const swIsO=v=>!!v&&typeof v==="object"&&!Array.isArray(v),swS=x=>typeof x==="string",swN=x=>typeof x==="number"&&isFinite(x),swB=x=>typeof x==="boolean",swHas=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const SW_SHAPE={
 set:["a",x=>swS(x)||swN(x)],days:["a",swN],obj:["o",swN],objmax:["o",swN],chk:["o",a=>Array.isArray(a)&&a.every(x=>x==null||swB(x))],
 three:["o",a=>Array.isArray(a)&&a.length===3&&a.every(Number.isInteger)&&a[0]>=0&&a[0]<=5],   /* Three for today: [stage, day it is due, day it was last asked] */
 mine:["a",o=>swIsO(o)&&swS(o.t)&&swS(o.sp)&&swS(o.ref)&&swS(o.sc)],
 myx:["a",m=>Array.isArray(m)&&(m.length===3||m.length===4)&&swS(m[0])&&SCI[m[0]]!=null&&Number.isInteger(m[1])&&Number.isInteger(m[2])&&m[1]>=0&&m[1]<=m[2]&&m[2]<PLAY[SCI[m[0]]].r.length&&(m.length<4||swN(m[3]))],
 frac:["s",v=>/^\d{1,3}\/\d{1,3}$/.test(v)&&+v.split("/")[0]<=+v.split("/")[1]],
 "lf5-hs":["o",swB],"lf6-rs":["o",swB],"lf9-ko":["o",swB],
 "lf9-ribbon":["x",m=>swIsO(m)&&swS(m.h)&&swS(m.l)&&(m.y==null||swN(m.y))],
 "lf3-clf":["x",o=>swIsO(o)&&["sc","ch","th"].every(f=>o[f]==null||swS(o[f]))]};
const SW_MAXMYX=30;   /* the page's own cap on pupil extracts (makeExtract) */
function swRule(k){if(SW_EXACT[k])return SW_EXACT[k];if(SW_SETTINGS.has(k))return ["settings","text"];for(const [re,c,m] of SW_PAT)if(re.test(k))return [c,m];return ["other","text"]}
function swJ(s){try{return JSON.parse(s)}catch(e){return undefined}}
function swOk(k,v){const t=SW_SHAPE[k]||SW_SHAPE[swRule(k)[1]];if(!t||v==="")return true;if(t[0]==="s")return t[1](v);const j=swJ(v);
 return t[0]==="a"?Array.isArray(j)&&j.every(t[1]):t[0]==="o"?swIsO(j)&&Object.values(j).every(t[1]):t[1](j)}
const swArr=s=>{const v=swJ(s);return Array.isArray(v)?v:null};
const swObj=s=>{const v=swJ(s);return v&&typeof v==="object"&&!Array.isArray(v)?v:null};
function swNum(s){if(s==null||String(s).trim()==="")return null;const n=+String(s).split("/")[0];return isNaN(n)?null:n}
/* saved quotations: this device's, then the file's that are new here (same words and scene); not yet cut to MINE_MAX */
function swMineJoin(h,f){const A=h==null||h===""?[]:swArr(h),B=swArr(f);if(!A||!B)return null;const id=o=>o&&typeof o==="object"?mineKey(o):JSON.stringify(o),seen=new Set(A.map(id)),r=A.slice();
 B.forEach(o=>{const i=id(o);if(SW_SHAPE.mine[1](o)&&!seen.has(i)){seen.add(i);r.push(o)}});return r}
const swMineLen=h=>{const a=h==null||h===""?null:swArr(h);return a?a.length:0};
/* two different values for one key → the combined value, or null when the pupil must choose */
function swMerge(kind,h,f,pick){
 if(kind==="flag")return h==="1"||f==="1"?"1":h;
 if(kind==="hi"||kind==="lo"||kind==="frac"){const a=swNum(h),b=swNum(f);if(a==null)return b==null?null:f;if(b==null)return h;return (kind==="lo"?b<a:b>a)?f:h}
 if(kind==="fours"){const a=swNum(h),b=swNum(f);if(b==null)return h;if(a==null)return f;return b<a?f:h}
 if(kind==="set"||kind==="days"){const A=swArr(h),B=swArr(f);if(!A||!B)return null;const ok=SW_SHAPE[kind][1],seen=new Set(A.map(x=>JSON.stringify(x))),r=A.slice();
  B.forEach(x=>{const s=JSON.stringify(x);if(ok(x)&&!seen.has(s)){seen.add(s);r.push(x)}});
  return JSON.stringify(kind==="days"?r.filter(x=>typeof x==="number").sort((x,y)=>x-y).slice(-60):r)}
 if(kind==="mine"){const r=swMineJoin(h,f);return r&&swArr(h)?JSON.stringify(r.slice(0,MINE_MAX)):null}
 if(kind==="myx"){const A=swArr(h),B=swArr(f);if(!A||!B)return null;const ids=new Set(A.map(m=>Array.isArray(m)?String(m[3]):"")),lines=new Set(A.map(m=>Array.isArray(m)?m.slice(0,3).join(","):"")),r=A.slice();
  B.forEach(m=>{if(!SW_SHAPE.myx[1](m)||m.length<4)return;const L=m.slice(0,3).join(",");if(ids.has(String(m[3]))||lines.has(L))return;ids.add(String(m[3]));lines.add(L);r.push(m)});
  return r.length>SW_MAXMYX?null:JSON.stringify(r)}   /* over the page's cap: the pupil chooses, rather than the page dropping some */
 if(kind==="obj"||kind==="objmax"||kind==="chk"||kind==="three"){const A=swObj(h),B=swObj(f);if(!A||!B)return null;const ok=SW_SHAPE[kind][1],r=Object.assign({},A);
  for(const k of Object.keys(B)){const a=r[k],b=B[k];if(k==="__proto__"||!ok(b))continue;if(!swHas(r,k)){r[k]=b;continue}if(JSON.stringify(a)===JSON.stringify(b))continue;
   if(kind==="three"){if(!ok(a)||b[2]>a[2]||(b[2]===a[2]&&b[0]>a[0]))r[k]=b}   /* the more recent answer wins */
   else if(kind==="objmax"){if(typeof b==="number"&&(typeof a!=="number"||b>a))r[k]=b}
   else if(kind==="chk"&&Array.isArray(a)&&Array.isArray(b)){r[k]=Array.from({length:Math.max(a.length,b.length)},(_,i)=>!!(a[i]||b[i]))}
   else if(pick==="file")r[k]=b}
  return JSON.stringify(r)}
 return null}
/* how many things a value holds, for the counts a pupil sees */
function swCount(k,v){if(v==null||v===""||k==="lf5-days"||SW_DEFAULTS[k]===v)return 0;const kind=swRule(k)[1];
 if(kind==="set"||kind==="days"||kind==="mine"||kind==="myx"){const a=swArr(v);return a?a.length:1}
 if(kind==="obj"||kind==="objmax"||kind==="chk"||kind==="three"){const o=swObj(v);return o?Object.keys(o).length:1}
 return 1}
function swProbe(){try{const L=localStorage;L.setItem("lf-sw-probe","1");L.removeItem("lf-sw-probe");return "ok"}catch(e){return e&&e.name==="QuotaExceededError"?"full":"blocked"}}
function swCollect(){const o={};try{const L=localStorage;for(let i=0;i<L.length;i++){const k=L.key(i);if(swAllowed(k)){const v=L.getItem(k);if(v!=null)o[k]=v}}}catch(e){}return o}
const SWS={st:swProbe(),file:null,picks:{},ret:null,dl:null,undoAsk:false,busy:false,failed:false,warnHidden:false};
if(SWS.st==="full"&&!Object.keys(swCollect()).length)SWS.st="blocked";

/* ---------- export ---------- */
function swDoc(){const H=swCollect(),data={};Object.keys(H).sort().forEach(k=>{data[k]=H[k]});
 return {app:SW_APP,kind:"my-work",format:SW_FORMAT,ver:+lsGet("lf-ver")||SW_VER,exportedAt:new Date().toISOString(),
  from:location.protocol==="file:"?"file":location.origin,count:Object.keys(data).length,
  note:"Your saved work from Hereafter. To bring it back, open Hereafter, choose ‘Save or move my work’, then ‘Choose a file’.",data}}
function swExportText(){return JSON.stringify(swDoc(),null,1)}
function swFileName(){const d=new Date(),p=n=>String(n).padStart(2,"0");return "hereafter-my-work-"+d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())+".json"}
const SWM={empty:"There’s nothing saved on this device yet. When you tick, write or score something, it is kept here, and then you can save it to a file.",
 noFiles:"Saving files isn’t allowed here, so your work is shown as text below. Select all of it, copy it, and keep it somewhere safe.",
 blocked:"Nothing can be brought in, because this browser isn’t letting Hereafter keep work."};
function swSay(slot,text,bad){const p=$("#sw-m-"+slot);if(!p)return;p.textContent=text||"";p.classList.toggle("bad",!!bad)}
function swShowText(text,msg){const b=$("#sw-textbox"),o=$("#sw-out");if(!b||!o)return;o.value=text;b.hidden=false;swSay("save",msg);o.focus();o.select()}
function swBlob(text,name,box){try{const u=URL.createObjectURL(new Blob([text],{type:"application/json"})),a=document.createElement("a");a.href=u;a.download=name;a.rel="noopener";a.hidden=true;
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),10000);
  if(box)swShowText(text,"Your file should now be in your Downloads folder: "+name+". If no file appeared, select all the text below and copy it (Ctrl+A, then Ctrl+C; Cmd on a Mac).");
  else swSay("save","Your file should now be in your Downloads folder: "+name+". If nothing appeared, use Copy as text.")}
 catch(e){swShowText(text,SWM.noFiles)}}
function swHasWork(){const H=swCollect();return Object.keys(H).some(k=>swCount(k,H[k])>0)}
function swSave(){if(SWS.saving)return;if(!swHasWork()){swSay("save",SWM.empty);return}
 const text=swExportText(),name=swFileName();SWS.saving=true;   /* one save at a time: a double click must not give two files */
 if(!SWS.dl){swBlob(text,name);setTimeout(()=>{SWS.saving=false},1500);return}   /* no claude.ai host: download at once, inside the click */
 swSay("save","Getting your file ready…");let slow;const fin=()=>{clearTimeout(slow);SWS.saving=false};
 Promise.race([SWS.dl,new Promise(r=>setTimeout(()=>r("wait"),2500))]).then(dl=>{
  if(!dl||dl==="wait"||typeof dl.save!=="function"){fin();swBlob(text,name,true);return}   /* a sandboxed frame may drop a download without a word: the text is there too */
  slow=setTimeout(()=>{if(SWS.saving){SWS.saving=false;swSay("save","Still waiting. If no save box appeared, you can use Copy as text instead.")}},8000);
  dl.save({filename:name,data:text}).then(()=>{fin();swSay("save","Saved. Look for "+name+" where your downloads usually go.")},e=>{fin();const c=e&&e.code;
   if(c==="declined")swSay("save","Not saved. You can try again, or use Copy as text.");
   else if(c==="rate_limited")swSay("save","A save box is already open. Finish with that one first, then try again. If you can’t see one, use Copy as text.");
   else swShowText(text,SWM.noFiles)})})}
function swCopy(){if(!swHasWork()){swSay("save",SWM.empty);return}
 const text=swExportText(),ok=()=>swSay("save","Copied. Paste it somewhere safe, such as an email to yourself or a file in your school OneDrive.");
 const fb=()=>{let done=false;try{const ta=document.createElement("textarea");ta.value=text;ta.setAttribute("readonly","");ta.style.position="fixed";ta.style.opacity="0";
   ($("#dlg-sw")||document.body).appendChild(ta);ta.select();done=document.execCommand("copy");ta.remove()}catch(e){}
  if(done)ok();else swShowText(text,"Your browser wouldn’t copy it for you. Select all the text below (Ctrl+A, or Cmd+A on a Mac), then copy it (Ctrl+C or Cmd+C).")};
 try{navigator.clipboard.writeText(text).then(ok,fb)}catch(e){fb()}}

/* ---------- import ---------- */
function swParse(text){if(typeof text!=="string"||!text.trim())return {err:"empty"};if(text.length>SW_MAXFILE)return {err:"big"};
 let d=swJ(text.trim());if(d===undefined){const a=text.indexOf("{"),b=text.lastIndexOf("}");if(a>=0&&b>a)d=swJ(text.slice(a,b+1))}
 if(!d||typeof d!=="object"||Array.isArray(d))return {err:"notjson"};
 if(d.app!==SW_APP)return {err:"app",app:typeof d.app==="string"?d.app.slice(0,40):""};
 if(!Number.isInteger(d.format)||d.format<1||!d.data||typeof d.data!=="object"||Array.isArray(d.data))return {err:"notjson"};
 const ver=Number.isInteger(d.ver)&&d.ver>0?d.ver:1;if(d.format>SW_FORMAT||ver>SW_VER)return {err:"newer"};
 const ks=Object.keys(d.data);if(ks.length>SW_MAXKEYS)return {err:"big"};
 let F={},skipped=0;for(const k of ks){const v=d.data[k];if(swAllowed(k)&&k.length<=200&&typeof v==="string"&&v.length<=SW_MAXVAL&&swOk(k,v))F[k]=v;else skipped++}
 if(ver<SW_VER)F=swMigrateData(F,ver);
 if(!Object.keys(F).length)return {err:"nothing",skipped};
 return {F,skipped,at:typeof d.exportedAt==="string"?d.exportedAt:"",from:typeof d.from==="string"?d.from:""}}
function swErr(r){switch(r.err){
 case "empty":return "There’s nothing to check yet. Paste all of your saved work first.";
 case "big":return "That’s too big to be saved work from Hereafter.";
 case "app":return "This file comes from another app"+(r.app?" (‘"+r.app+"’)":"")+", not Hereafter, so it can’t be brought in here.";
 case "newer":return "This file was made by a newer version of Hereafter. Open the newest Hereafter and bring it in there.";
 case "nothing":return "This file has no saved work from Hereafter in it.";
 default:return "This doesn’t look like saved work from Hereafter. If you copied it, make sure you copied all of it, from the first { to the last }."}}
const SW_PASTEHINT=" If you can, choose the saved file instead.";
/* what an import would do. picks: {category: "here"|"file"} for values that differ */
function swPlan(F,picks){const H=swCollect(),P={cats:{},writes:{},total:0,things:0,over:0};SW_CATS.forEach(([c])=>{P.cats[c]={new:0,joined:0,differ:[],same:0,here:0}});
 for(const k of Object.keys(F)){const [c,kind]=swRule(k),C=P.cats[c],h=H[k],pick=(picks&&picks[c])||"here";let f=F[k];
  if(f==="")continue;   /* a box the pupil emptied counts as nothing: never written, never "different" */
  if(kind==="mine"){const j=swMineJoin(h,f);if(j&&j.length>MINE_MAX){P.over=Math.max(0,j.length-Math.max(MINE_MAX,swMineLen(h)));if(h==null||h==="")f=JSON.stringify(j.slice(0,MINE_MAX))}
   else if(j&&(h==null||h==="")&&j.length!==(swArr(f)||[]).length)f=JSON.stringify(j.slice(0,MINE_MAX))}   /* more than My quotations holds: say so; on an empty device write only what fits, and each quotation once */
  if(h===undefined||h===""||SW_DEFAULTS[k]===h){if(f!==h){const n=Math.max(1,swCount(k,f));P.writes[k]=f;C.new+=n;P.things+=n}else C.same+=swCount(k,f);continue}
  if(h===f){C.same+=swCount(k,h);continue}
  const m=swMerge(kind,h,f,pick);
  if(m==null){C.differ.push(k);if(pick==="file"){P.writes[k]=f;P.things+=1}continue}
  if(m===h){C.same+=swCount(k,h);continue}
  const n=Math.max(1,swCount(k,m)-swCount(k,h));P.writes[k]=m;C.joined+=n;P.things+=n}
 for(const k of Object.keys(H))if(!swHas(F,k)||F[k]==="")P.cats[swRule(k)[0]].here+=swCount(k,H[k]);
 P.total=Object.keys(P.writes).length;return P}
function swRead(text,pasted){if(SWS.st==="blocked"){swSay("in",SWM.blocked,true);return}
 const r=swParse(text);if(r.err){swSay("in",swErr(r)+(pasted&&r.err==="notjson"?SW_PASTEHINT:""),true);return}
 SWS.file=r;SWS.picks={};const box=$("#sw-imp");if(box)box.innerHTML=swImpHTML();const h=$("#sw-h-prev");if(h)h.focus()}
function swReadFile(file){if(file.size>SW_MAXFILE){swSay("in",swErr({err:"big"}),true);return}swSay("in","Reading the file…");
 (file.text?file.text():new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>res(String(fr.result));fr.onerror=rej;fr.readAsText(file)}))
  .then(swRead,()=>swSay("in","That file couldn’t be opened. Try saving it again.",true))}
function swApply(){if(SWS.busy||!SWS.file)return;const P=swPlan(SWS.file.F,SWS.picks),ks=Object.keys(P.writes);if(!ks.length)return;SWS.busy=true;SWS.failed=false;
 const before={};ks.forEach(k=>{before[k]=lsGet(k)});   /* null: the key was not here */
 const prev=lsGet("lf-sw-undo");   /* the last import's safety copy: back again if this import is rolled back */
 let L;try{L=localStorage;L.setItem("lf-sw-undo",JSON.stringify({at:new Date().toISOString(),n:P.things,before}))}
 catch(e){SWS.busy=false;swSay("in","There isn’t enough room on this device to bring this in safely. Nothing was changed.",true);return}
 const done=[];
 try{for(const k of ks){L.setItem(k,P.writes[k]);done.push(k)}}
 catch(e){let bad=false;   /* put back in the reverse of the order written, so each step fits as it did before */
  for(const k of done.reverse()){try{before[k]==null?L.removeItem(k):L.setItem(k,before[k])}catch(_){bad=true}}
  SWS.busy=false;
  if(bad){SWS.failed=true;SWS.undoAsk=false;SWS.file=null;SWS.picks={};swRender();swSay("in","There wasn’t room for all of it, and not everything could be put back as it was. Use ‘Undo that import’ below to put your work back.",true);const ub=$("#dlg-sw [data-sw=undo]");if(ub){ub.setAttribute("aria-describedby","sw-m-in");ub.focus()}else{const m=$("#sw-m-in");if(m){m.tabIndex=-1;m.focus()}}return}
  try{prev==null?L.removeItem("lf-sw-undo"):L.setItem("lf-sw-undo",prev)}catch(_){}   /* the last import stays undoable */
  swSay("in","There wasn’t room on this device for all of it, so nothing was changed.",true);return}
 swReload("added",P.things,P.over)}
function swUndo(){const u=swObj(lsGet("lf-sw-undo")||"");if(!u||!u.before||typeof u.before!=="object")return;
 try{const L=localStorage;const sz=(k,v)=>v==null?0:k.length+String(v).length,cur=k=>{const c=L.getItem(k);return c==null?0:k.length+c.length};   /* least room first: keys that shrink or go, then those that grow */
  for(const k of Object.keys(u.before).filter(swAllowed).sort((a,b)=>(sz(a,u.before[a])-cur(a))-(sz(b,u.before[b])-cur(b)))){const v=u.before[k];if(v==null)L.removeItem(k);else L.setItem(k,String(v))}L.removeItem("lf-sw-undo")}
 catch(e){swSay("undo","Sorry, the undo didn’t finish. Try again, or ask your teacher.",true);return}
 swReload("undone",0)}
/* reload so every part of the page reads the new work; come back to the same place */
function swReload(m,n,o){try{localStorage.setItem("lf-sw-return",JSON.stringify({at:Date.now(),h:location.hash||"#home",y:Math.round(scrollY),m,n,o:+o||0}))}catch(e){}
 location.reload();
 setTimeout(()=>{SWS.busy=false;swSay(m==="undone"?"undo":"in","Done. Reload the page to see all of it in place.")},1500)}

/* ---------- the dialogue ---------- */
const SW_LENS={m:"Meaning",i:"Imagery",f:"Feeling",a:"Writer’s aims",l:"Link",solo:"On your own"};
const SW_NAMES={"lf-size":"Text size","lf-calm":"Calmer motion","lf-candle":"Candlelight","lf-ov":"Colour overlay","lf-ov-a":"Overlay strength","lf-spacing":"Line and letter spacing","lf-contrast":"High contrast","lf-big":"Bigger buttons","lf-theme":"Lighting","lf-clear":"Clear reading","lf-ruler":"Reading ruler","lf-witch-on":"Witching hour","lf-depth":"Read at","lf-year":"Class (Year 9 or GCSE)","lf-rgl":"Play: how glosses show","lf-rcol":"Play: speaker colours","lf-kfocus":"Organiser: test focus","lf-last":"Last timeline moment","lf-read":"Last scene read","lf9-ribbon":"Your ribbon","lf9-ko":"Organiser: open sections","lf5-hs":"Title page: open sections","lf6-rs":"Resources: open shelves","lf6-lv":"Resources: level","lf4-cxsub":"Context: part","lf4-cxmode":"Context: one card or all","lf4-cxcur":"Context: card","lf4-cxgame":"Context: game","lf8-tool":"Workshop: tool","lf7-on":"Step by step: on or off","lf7-last":"Step by step: where you were","lf7-aim":"Step by step: your target grade","lf7-tier":"Step by step: Show","lf7-help":"Step by step: help","lf7-x":"Step by step: extract","lf7-focus":"Step by step: paragraph focus","lf7-round":"Step by step: round","lf7-plan":"Step by step: plan","lf5-cq":"Which character art thou?","lf3-names":"Classroom: class list","lf9-three":"Three for today: your seeds","lf9-soon":"Test soon: your note for next time","lf9-first":"First reading (no spoilers)","lf9-cn":"Content notes before scenes","lf9-reach":"First reading: read up to","lf3-clf":"Classroom: filters","lf3-clim":"Classroom: read up to","lf3-dnt":"Classroom: Do Now type"};
function swShort(s,n){s=String(s).replace(/\s+/g," ").trim();return s.length>n?s.slice(0,n-1)+"…":s}
function swLabel(k){if(SW_NAMES[k])return SW_NAMES[k];let m;
 if((m=k.match(/^lf-x-(\d+)-/))){const x=EXTRACTS.find(e=>String(e.id)===m[1]);const f=/-essay$/.test(k)?"your essay":/-thesis$/.test(k)?"your argument":/-q\d+$/.test(k)?"quotation note":"lens note";return "Extract practice · "+(x?swShort(x.t,40):"extract "+m[1])+" · "+f}
 if(/^lf-plan-/.test(k))return "Plan · your argument";
 if(/^lf-dec-/.test(k))return "Decode a line · your note";
 if((m=k.match(/^lf4-cxw-(.+)$/)))return "Context · your sentence ("+m[1]+")";
 if(/^lf7-n-/.test(k))return "Step by step · your note";
 if(/^lf8-fixta-/.test(k))return "Find and fix · your fix";
 if(/^lf3-lv-/.test(k))return "Games · level";
 if((m=k.match(/^lf-([0-9a-z_]+)-(m|i|f|a|l|solo)$/))){const X=EXPLODE[m[1]];return "Explosion notes · "+(X&&X.q?"‘"+swShort(String(X.q).split(" / ")[0],40)+"’":"your own quotation")+" · "+SW_LENS[m[2]]}
 return k}
function swWords(s){const n=String(s).trim()?String(s).trim().split(/\s+/).length:0;return n===1?"1 word":n+" words"}
function swDiffText(h,f,c){if(c==="notes")return "this device: "+swWords(h)+" · file: "+swWords(f);
 if(h.length>40||f.length>40)return "different on each";const q=s=>s===""?"(empty)":"“"+swShort(s,30)+"”";return "this device: "+q(h)+" · file: "+q(f)}
function swWhen(iso){const d=new Date(iso);return iso&&!isNaN(d)?d.toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}):""}
function swFrom(s){if(!s||s==="null")return "";if(s==="file")return "a copy of the page saved on a computer";if(s===location.origin)return "this web address";if(/claude/i.test(s))return "the Hereafter link on claude.ai";return s.replace(/^https?:\/\//,"")}
function swHaveHTML(){const H=swCollect(),n={};Object.keys(H).forEach(k=>{const c=swRule(k)[0];n[c]=(n[c]||0)+swCount(k,H[k])});
 const parts=SW_CATS.filter(([c])=>n[c]).map(([c,t])=>esc(t)+": <b>"+n[c]+"</b>");
 return '<p class="sw-have">'+(parts.length?"On this device: "+parts.join(" · "):"Nothing is saved on this device yet.")+'</p>'}
function swSumText(P,nd){return P.total?"Adding this will change "+P.things+" saved item"+(P.things===1?"":"s")+" on this device. A safety copy of each is kept first, so you can undo it."+(lsGet("lf-sw-undo")?" This replaces the safety copy from your last import.":"")
 :P.over?"Nothing will be added: My quotations is full.":nd?"Nothing will change unless you choose ‘Use the file’s’ above.":"Nothing new: everything in this file is already here."}
function swPrevHTML(){const R=SWS.file,P=swPlan(R.F,SWS.picks),when=swWhen(R.at),from=swFrom(R.from);let nd=0;
 const rows=SW_CATS.map(([c,t])=>{const C=P.cats[c],d=C.differ.length;if(!(C.new||C.joined||d||C.same||C.here))return "";if(d)nd++;
  const bits=[C.new&&'<span class="sw-new">'+C.new+' new</span>',C.joined&&C.joined+' joined together',d&&'<span class="sw-dif">'+d+' different</span>',C.same&&C.same+' already here',C.here&&C.here+' only on this device (kept)'].filter(Boolean);
  const pick=SWS.picks[c]||"here";
  return '<li class="sw-cat"><p class="sw-cn">'+esc(t)+'</p><p class="sw-ct">'+bits.join(" · ")+'</p>'+(d?
   '<fieldset class="sw-r"><legend>'+(d===1?"1 item is":d+" items are")+' different here and in the file. Which do you want?</legend>'+
   '<label><input type="radio" name="sw-r-'+c+'" value="here" data-swr="'+c+'"'+(pick==="here"?" checked":"")+'> Keep this device’s</label>'+
   '<label><input type="radio" name="sw-r-'+c+'" value="file" data-swr="'+c+'"'+(pick==="file"?" checked":"")+'> Use the file’s</label></fieldset>'+
   '<details class="sw-diff"><summary>See what’s different</summary><ul>'+C.differ.slice(0,50).map(k=>'<li><b>'+esc(swLabel(k))+'</b><span>'+esc(swDiffText(lsGet(k)||"",R.F[k],c))+'</span></li>').join("")+(d>50?'<li>and '+(d-50)+' more</li>':'')+'</ul></details>':'')+'</li>'}).join("");
 return '<div class="sw-prev"><h4 id="sw-h-prev" tabindex="-1">What’s in this file</h4>'+
  ((when||from)?'<p class="sw-meta">Saved'+(when?" "+esc(when):"")+(from?", from "+esc(from):"")+'.</p>':'')+
  '<ul class="sw-cats">'+rows+'</ul>'+
  (nd>1?'<div class="sw-row"><button type="button" class="small-btn" data-sw="allhere">Keep this device’s for everything</button><button type="button" class="small-btn" data-sw="allfile">Use the file’s for everything</button></div>':'')+
  (R.skipped?'<p class="sw-note">'+(R.skipped===1?"1 item in the file was":R.skipped+" items in the file were")+' left out, because Hereafter can’t use them.</p>':'')+
  (P.over?'<p class="sw-note">'+(P.over===1?"1 saved quotation in the file won’t":P.over+" saved quotations in the file won’t")+' be added, because My quotations holds '+MINE_MAX+' at most. Export a copy first, then remove some from My quotations here.</p>':'')+
  '<p class="sw-sum" id="sw-sum">'+swSumText(P,nd)+'</p>'+
  '<div class="sw-row"><button type="button" class="btn red" data-sw="apply"'+(P.total?"":" disabled")+'>Add to my work</button><button type="button" class="btn" data-sw="cancel">Choose another file</button></div>'+
  '<p class="sw-msg" id="sw-m-in" role="status"></p></div>'}
function swImpHTML(){if(SWS.file)return swPrevHTML();
 return '<p>Choose a file you saved from Hereafter, or paste the text. You will see what will change before anything does. Close any other Hereafter tabs first.</p>'+
 '<div class="sw-row"><label class="btn sw-pick"><input type="file" id="sw-file" class="sr-only" accept=".json,application/json,text/plain">Choose a file</label></div>'+
 '<details class="sw-paste"><summary>Paste text instead</summary><label class="sr-only" for="sw-in">Paste your saved work</label><textarea id="sw-in" rows="5" spellcheck="false" placeholder="Paste all of it, from the first { to the last }"></textarea><button type="button" class="btn" data-sw="check">Check this text</button></details>'+
 '<p class="sw-msg" id="sw-m-in" role="status"></p>'}
function swUndoHTML(){const u=swObj(lsGet("lf-sw-undo")||"");if(!u||!u.before)return "";const when=swWhen(u.at),n=+u.n||Object.keys(u.before).length;
 return '<section class="sw-sec" aria-labelledby="sw-h-undo"><h3 id="sw-h-undo">Undo the last import</h3>'+(SWS.failed?'<p>An import did not finish'+(when?" on "+esc(when):"")+'. Undo puts back what was here before.</p>':'<p>You brought in work'+(when?" on "+esc(when):"")+' ('+n+' item'+(n===1?"":"s")+' changed). Undo puts back what was here before.</p>')+
 '<div class="sw-row"><button type="button" class="btn" data-sw="undo">Undo that import</button></div><p class="sw-msg" id="sw-m-undo" role="status"></p></section>'}
function swRender(){const d=$("#dlg-sw");if(!d)return;
 d.innerHTML='<div class="dlg-top"><div><p class="mono">My work</p><h2 id="sw-title" tabindex="-1">Keep your work safe.</h2></div><button type="button" class="x" data-close>Close</button></div>'+
 '<p class="sw-lede">Hereafter keeps your ticks, notes, saved quotations and scores in this browser, at this web address only. To use them somewhere else, such as another computer, save them to a file here, then bring the file in there.</p>'+
 (SWS.st==="blocked"?'<p class="sw-alert"><b>This browser isn’t letting Hereafter keep your work.</b> Nothing is saved here, so there is nothing to save to a file, and nothing can be brought in. Try a normal window (not a private one), or another browser.</p>':
 swHaveHTML()+
 '<section class="sw-sec" aria-labelledby="sw-h-save"><h3 id="sw-h-save">Save my work</h3><p>One file with all of it. Keep it somewhere safe, such as an email to yourself or your school OneDrive.</p>'+
 '<div class="sw-row"><button type="button" class="btn red" data-sw="save">Save to a file</button><button type="button" class="btn" data-sw="copy">Copy as text</button></div>'+
 '<p class="sw-msg" id="sw-m-save" role="status"></p>'+
 '<div class="sw-text" id="sw-textbox" hidden><label for="sw-out">Your work as text</label><textarea id="sw-out" rows="6" readonly spellcheck="false"></textarea></div></section>'+
 '<section class="sw-sec" aria-labelledby="sw-h-in"><h3 id="sw-h-in">Bring in work</h3><div id="sw-imp">'+swImpHTML()+'</div></section>'+
 swUndoHTML())}
function swOpen(opener){const d=$("#dlg-sw");if(!d)return;
 const pn=$("#display-panel");if(opener&&pn&&opener.closest("#display-panel")){pn.hidden=true;$("#t-display").setAttribute("aria-expanded","false")}
 const help=$("#dlg-help");if(opener&&help&&opener.closest("#dlg-help"))closeDlg(help);
 SWS.ret=!opener?null:opener.closest("#display-panel")?$("#t-display"):opener.closest("#dlg-help")?$("#t-help"):opener;
 SWS.file=null;SWS.picks={};SWS.undoAsk=false;SWS.busy=false;SWS.saving=false;
 if(!SWS.dl&&window.claude&&typeof window.claude.use==="function")SWS.dl=Promise.resolve().then(()=>window.claude.use("downloads")).catch(()=>null);
 swRender();openDlg(d);const h=$("#sw-title");if(h)h.focus()}
function swClosed(){const r=SWS.ret;SWS.ret=null;const ok=el=>el&&el.isConnected&&el.getClientRects().length;if(ok(r)){r.focus();return}const b=$("#t-display");if(ok(b))b.focus()}
function swSum(){if(!SWS.file)return;const P=swPlan(SWS.file.F,SWS.picks),nd=SW_CATS.filter(([c])=>P.cats[c].differ.length).length,s=$("#sw-sum"),b=document.querySelector('#dlg-sw [data-sw="apply"]');
 if(s)s.textContent=swSumText(P,nd);if(b)b.disabled=!P.total}
/* the warning when work can't be kept: on load if storage is blocked or full, or the first time a save fails */
function swWarn(){const w=$("#sw-warn");if(!w||SWS.warnHidden||!w.hidden)return;
 const mode=SWS.st!=="ok"?SWS.st:swFail.n?(swFail.q?"full":swProbe()):"ok";   /* a quota error says "full" itself; a small probe can still fit */if(mode==="ok")return;
 w.innerHTML=mode==="full"?'<b>Hereafter is running out of room on this device.</b> New work may not be kept. <button type="button" class="small-btn" data-sw-open>Save my work to a file</button> <button type="button" class="small-btn" data-sw="hide">Hide this</button>'
  :'<b>Your work isn’t being saved.</b> This browser isn’t letting Hereafter keep anything, so ticks, notes and scores will be lost when you close the page. Try a normal window (not a private one), or another browser. <button type="button" class="small-btn" data-sw="hide">Hide this</button>';
 w.hidden=false}

/* one plain line beside the places pupils write (My quotations, Plan, Extract practice, Step by step: Write) */
function swHereNote(){return '<p class="sw-here">Kept in this browser only. A shared school computer may not keep it. <button type="button" class="small-btn" data-sw-open>Export a copy</button></p>'}

/* ---------- wiring ---------- */
HOWTO.push(["Keep your work safe.","Your ticks, notes, saved quotations and scores stay in this browser, at this web address only. <em>Save or move my work</em> (on the title page, and under <em>Settings</em>) saves them all to one file, so you can bring them back here or onto another computer. <button type=\"button\" class=\"small-btn\" data-sw-open>Save or move my work</button>"]);
{const g=HT5.find(x=>x[0]==="Start here");if(g)g[1].push("Keep your work safe")}
document.addEventListener("click",ev=>{const t=ev.target;if(!(t instanceof Element))return;
 const o=t.closest("[data-sw-open]");if(o){ev.preventDefault();swOpen(o);return}
 const a=t.closest("[data-sw]");if(!a)return;const k=a.dataset.sw;
 if(k==="hide"){SWS.warnHidden=true;$("#sw-warn").hidden=true;return}
 if(k==="save"){swSave();return}
 if(k==="copy"){swCopy();return}
 if(k==="check"){const i=$("#sw-in");swRead(i?i.value:"",true);return}
 if(k==="apply"){swApply();return}
 if(k==="cancel"){SWS.file=null;SWS.picks={};const b=$("#sw-imp");if(b)b.innerHTML=swImpHTML();const f=$("#sw-file");if(f)f.focus();return}
 if(k==="allhere"||k==="allfile"){const v=k==="allfile"?"file":"here";SW_CATS.forEach(([c])=>{SWS.picks[c]=v});document.querySelectorAll("#dlg-sw input[data-swr]").forEach(r=>{r.checked=r.value===v});swSum();return}
 if(k==="undo"){if(!SWS.undoAsk){SWS.undoAsk=true;a.textContent="Yes, undo it";swSay("undo","Anything you changed in those items since then will go back too. Press again to undo.");return}swUndo();return}});
document.addEventListener("change",ev=>{const t=ev.target;
 if(t.id==="sw-file"&&t.files&&t.files[0]){const f=t.files[0];t.value="";swReadFile(f);return}
 if(t.dataset&&t.dataset.swr){SWS.picks[t.dataset.swr]=t.value;swSum()}});
{const d=$("#dlg-sw");if(d)d.addEventListener("close",swClosed)}
swFail.on=swWarn;swWarn();
/* back from an import or an undo: the same place, and a note of what happened */
{const raw=lsGet("lf-sw-return");if(raw!=null){try{localStorage.removeItem("lf-sw-return")}catch(e){}
 const r=swObj(raw);if(r&&Date.now()-(+r.at||0)<120000){
  if(typeof r.h==="string"&&/^#[\w.:-]*$/.test(r.h)&&r.h!==location.hash){try{history.replaceState(null,"",r.h)}catch(e){}}
  const msg=r.m==="undone"?"Import undone. Your work is back as it was.":"Your work is in: "+(+r.n||0)+" item"+(+r.n===1?"":"s")+" added or updated. To take it back, open ‘Save or move my work’ and choose Undo."+(+r.o?" "+(+r.o)+" saved quotation"+(+r.o===1?"":"s")+" from the file didn’t fit: My quotations holds "+MINE_MAX+".":"");
  setTimeout(()=>{if(+r.y)window.scrollTo({top:+r.y});s7toast('<p class="mono">My work</p><p>'+esc(msg)+'</p>');announce(msg)},600)}}}
/* a link ending #mywork opens My work (at start-up) */
if(location.hash==="#mywork"){try{history.replaceState(null,"","#home")}catch(e){}setTimeout(()=>swOpen(null),400)}

