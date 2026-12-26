/* ================= WORKSHOP: MAKE A CLAIM (25 Dec 2026) =================
   #workshop-claim: from an exam question to the question underneath it, then a dial from ‘might’ to ‘proves’ that changes what the claim has to prove.
   Data: CLAIMS and CLWORDS (src/content/20-claims.js). Nothing is saved: CM lasts for the visit. */
const CM={q:0,pick:-1,d:0,seen:new Set([0])};
const cmNew=()=>{CM.pick=-1;CM.d=0;CM.seen=new Set([0])};
const cmOpen=()=>CM.pick===0;
const cmOrd=q=>[[1,0,2],[0,2,1],[2,1,0],[1,2,0],[0,1,2],[2,0,1]][q%6];
/* the dial: a half-circle in four parts, more heavily inked as the claim gets stronger, with a dagger for a pointer */
function cmDial(d){const P=(r,a)=>{const t=a*Math.PI/180;return (170-r*Math.cos(t)).toFixed(1)+" "+(168-r*Math.sin(t)).toFixed(1)};let s="";
 for(let i=0;i<4;i++){const a=i*45,b=a+45;s+='<g data-cm="d:'+i+'" class="cm-seg s'+i+(i===d?" on":"")+'"><path d="M'+P(152,a)+'A152 152 0 0 1 '+P(152,b)+'L'+P(66,b)+'A66 66 0 0 0 '+P(66,a)+'Z"/>';
  const n=[4,8,14,0][i];for(let k=1;k<n;k++){const t=a+45*k/n;s+='<path class="cm-cut" d="M'+P(152,t)+'L'+P(152-[12,16,20][i],t)+'"/>'}
  s+='<text transform="translate('+P(107,a+22.5).replace(" ",",")+') rotate('+(a+22.5-90)+')" text-anchor="middle" dominant-baseline="middle">'+CLWORDS[i][0]+'</text></g>'}
 return '<svg class="cm-dial" viewBox="0 0 340 190" aria-hidden="true" focusable="false">'+s+'<g class="cm-hand" style="transform:rotate('+(d*45-67.5)+'deg)"><path d="M170 98L176.500 109L174.500 146H165.500L163.500 109Z"/><path class="cm-gd" d="M156 144H184V151H156Z"/><path d="M166 151H174V166H166Z"/></g><circle class="cm-hub" cx="170" cy="168" r="11"/><path class="cm-base" d="M6 176H334V181H6ZM22 185H318V187H22Z"/></svg>'}
function cmInner(){const C=CLAIMS[CM.q],o=cmOpen(),p=CM.pick,D=C.d[CM.d];
 let h='<div class="cm"><p class="es-n">Every essay question has another question inside it, one that you could argue about. Find it, and you have the start of a claim.</p><div class="seg cm-pick" role="group" aria-label="The question is about">'+CLAIMS.map((c,i)=>'<button type="button" data-cm="q:'+i+'" aria-pressed="'+(i===CM.q)+'">'+esc(c.n)+'</button>').join("")+'</div>'+
  '<section class="cm-1"><div><p class="lab">'+(w8y9()?"The question":"The exam asks")+'</p><p class="es-qt" id="cm-q" tabindex="-1">'+esc(C.q)+'</p></div><div><h4>Which question could you argue about?</h4><div class="qz-opts">'+cmOrd(CM.q).map((k,i)=>{const a=C.ask[k];return '<button type="button" class="qz-opt'+(p<0?"":k===0&&o?" right":k===p?" wrong":o?" dim":"")+'" data-cm="a:'+k+'"'+(o?" disabled":"")+'><b>'+"ABC"[i]+'</b><span>'+esc(a[0])+'</span></button>'}).join("")+'</div>'+
  (p<0?"":'<div class="qz-fb '+(o?"ok":"no")+'" role="status"><p>'+(o?"<b>Yes.</b> ":"<b>Not this one.</b> ")+esc(C.ask[p][1])+'</p></div>')+'</div></section>';
 if(!o)return h+'</div>';
 const best=CM.d===C.b,far=CM.d===3,all=CM.seen.size===4;
 h+='<section class="cm-2" aria-labelledby="cm-h"><h4 id="cm-h" tabindex="-1">Now turn the dial</h4><p class="cm-lead">One small word changes how much you have to prove. Try all four, and decide which claim you would rather defend.</p><div class="cm-two"><div class="cm-l">'+cmDial(CM.d)+'<div class="cm-stops" role="group" aria-label="How strong is the claim?">'+CLWORDS.map((w,i)=>'<button type="button" data-cm="d:'+i+'" aria-pressed="'+(i===CM.d)+'">'+w[0]+(CM.seen.has(i)&&i!==CM.d?'<i aria-label="tried">·</i>':"")+'</button>').join("")+'</div><p class="cm-when">'+esc(CLWORDS[CM.d][1])+'</p></div>'+
  '<div class="cm-r" role="status"><p class="cm-claim'+(far?" far":"")+'">'+esc(D[0]).replace(/\b(might|suggests|shows|proves)\b/,'<em>$1</em>')+'</p><dl><div><dt>You now have to prove</dt><dd>'+esc(D[1])+'</dd></div><div><dt>'+(far?"The line that breaks it":!CM.d?"A line to start from":CM.d===2&&C.b!==2?"The line that gets in the way":"A line that helps")+'</dt><dd><q class="cm-line">‘'+verse(D[2][1])+'’</q> <button type="button" class="linkish" data-g3read="'+esc(D[2][0]+"|"+D[2][1].split(" / ")[0])+'" title="Read it in the play">'+D[2][0]+'</button><br>'+esc(D[3])+'</dd></div></dl>'+
  (all?'<p class="cm-best"><b>'+(best?"This is the one we would defend. ":"We would go for ‘"+CLWORDS[C.b][0]+"’. ")+'</b>'+esc(C.bw)+'</p>':'<p class="cm-left">'+numWord(4-CM.seen.size).replace(/^./,c=>c.toUpperCase())+' more to try.</p>')+'</div></div></section>';
 if(all)h+='<section class="cm-3"><h4>Write your own</h4><p>Answer the same question in one sentence. You are allowed to disagree with ours: these are readings, and another one can be just as good if the lines support it.</p><p class="cm-frame">Shakespeare <i>suggests / shows</i> that … , because in <i>one scene</i> … , although in <i>another</i> …</p><p data-d="2">‘Although’ is worth the trouble. It makes you find the line that disagrees with you, and answer it before an examiner asks.</p><div class="q-actions"><button type="button" class="btn red" data-w8tool="build">Build the paragraph →</button><button type="button" class="btn" data-cm="next">Another question</button></div></section>';
 return h+'</div>'}
W8TOOLS.splice(0,0,["claim","Make a claim","Find the question inside the question, then turn the dial from ‘might’ to ‘proves’","scale"]);
W8R.w8cm=cmInner;W8BOX.claim="w8cm";
if(lsGet("lf8-tool")==="claim")W8.tool="claim";
{const _r=renderW8;renderW8=function(){const v=_r.apply(this,arguments),p=document.querySelector("#w8-body .arc-top p");if(p)p.textContent=(w8y9()?"Four":"Eight")+" tools for the step from knowing the play to writing about it.";return v}}
function cmGo(v){CM.d=v;CM.seen.add(v);w8Re('.cm-stops [data-cm="d:'+v+'"]')}
document.addEventListener("click",ev=>{const t=ev.target instanceof Element&&ev.target.closest("[data-cm]");if(!t)return;ev.stopImmediatePropagation();const [a,v]=t.dataset.cm.split(":");
 if(a==="q"){CM.q=+v;cmNew();w8Re('.cm-pick [data-cm="q:'+v+'"]')}
 else if(a==="a"){CM.pick=+v;const f=w8Re(+v?'[data-cm="a:'+v+'"]':"#cm-h");if(!+v&&f){const y=f.getBoundingClientRect().top;if(y>innerHeight*.45)window.scrollTo({top:scrollY+y-150,behavior:calm()?"auto":"smooth"})}}
 else if(a==="d"){const from=CM.d;cmGo(+v);const n=document.querySelector(".cm-hand");if(n&&!calm()&&from!==+v&&n.animate)n.animate([{transform:"rotate("+(from*45-67.5)+"deg)"},{transform:"rotate("+(v*45-67.5)+"deg)"}],{duration:520,easing:"cubic-bezier(.3,1.5,.5,1)"})}
 else{CM.q=(CM.q+1)%CLAIMS.length;cmNew();const f=w8Re("#cm-q"),m=document.querySelector(".cm-pick");if(f&&m)window.scrollTo({top:Math.max(0,scrollY+m.getBoundingClientRect().top-140)})}},true);
