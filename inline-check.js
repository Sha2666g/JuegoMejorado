
const E=Engine,IMG='board.png';
const IW=1960,IH=1892,CW=1200,K=CW/IW,CH=Math.round(IH*K);
const PC=['#ff0000','#0070c0','#ffff00','#00b050'],NAMES=['Rojo','Azul','Amarillo','Verde'],START=[0,17,34,51],FINAL=73;
const SEG=new Set([0,7,17,24,34,41,51,58]);
const X=[0,77.6,155.2,232.8,310.4,388],R=[1570,1648,1726,1804,1882,1960],TY=[0,72.6,145.2,217.8,290.4,363],BY=[1525,1598.4,1671.8,1745.2,1818.6,1892];
const mid=(a,k)=>(a[k]+a[k+1])/2;
const tl=k=>[574,mid(TY,k),'h'],tr=k=>[1383.5,mid(TY,k),'h'],bl=k=>[574,mid(BY,k),'h'],br=k=>[1383.5,mid(BY,k),'h'],
 lu=k=>[mid(X,k),544,'v'],ll=k=>[mid(X,k),1344,'v'],ru=k=>[mid(R,k),544,'v'],rl=k=>[mid(R,k),1344,'v'];
function fan(C,P){const o=[];for(let k=0;k<6;k++){const a=P[k],b=P[k+1];o.push([(C[0]+a[0]+b[0])/3,(C[1]+a[1]+b[1])/3,a[1]==b[1]?'h':'v'])}return o}
const FTL=fan([388,363],[[760,363],[760,475],[760,578],[760,725],[610,725],[492,725],[388,725]]),
FBL=fan([388,1525],[[388,1163],[497,1163],[610,1163],[760,1163],[760,1313],[760,1420],[760,1525]]),
FBR=fan([1570,1525],[[1197,1525],[1197,1415],[1197,1310],[1197,1163],[1350,1163],[1460,1163],[1570,1163]]),
FTR=fan([1570,363],[[1570,725],[1456,725],[1348,725],[1197,725],[1197,578],[1197,475],[1197,363]]);
const RING=[tl(4),...FTL,lu(4),lu(3),lu(2),lu(1),lu(0),[38.8,944,'v'],ll(0),ll(1),ll(2),ll(3),ll(4),...FBL,bl(0),bl(1),bl(2),bl(3),bl(4),[978.5,1855.5,'h'],br(4),br(3),br(2),br(1),br(0),...FBR,rl(0),rl(1),rl(2),rl(3),rl(4),[1921,944,'v'],ru(4),ru(3),ru(2),ru(1),ru(0),...FTR,tr(4),tr(3),tr(2),tr(1),tr(0),[978.5,36.3,'h'],tl(0),tl(1),tl(2),tl(3)];
const JAIL=[[[98,90],[291,90],[98,272],[291,272]],[[95,1617],[288,1617],[95,1800],[288,1800]],[[1673,1615],[1866,1615],[1673,1797],[1866,1797]],[[1669,93],[1862,93],[1669,275],[1862,275]]];
const GOAL=[[965,830],[850,948],[972,1067],[1095,948]];
function lanePt(p,k){if(p==0)return[978.5,(k+.5)*72.5,'h'];if(p==1)return[(k+.5)*76,944,'v'];if(p==2)return[978.5,1892-(k+.5)*72.9,'h'];return[1960-(k+.5)*76.3,944,'v']}
function ptG(p,i,g){if(g<0){const[a,b]=JAIL[p][i];return[a,b,'h','j'+p+i]}
 if(g<=63){const c=(START[p]+g)%68,[x,y,ax]=RING[c];return[x,y,ax,'r'+c]}
 if(g<=72){const[x,y,ax]=lanePt(p,g-63);return[x,y,ax,'l'+p+g]}
 const[gx,gy]=GOAL[p],o=(i-1.5)*26;return p%2?[gx,gy+o,'h','g'+p+i]:[gx+o,gy,'h','g'+p+i]}
const cv=document.getElementById('c'),ctx=cv.getContext('2d');cv.width=CW;cv.height=CH;
const img=new Image();img.onload=()=>S&&draw();img.src=IMG;
const $=id=>document.getElementById(id),r6=()=>1+Math.random()*6|0,sleep=ms=>new Promise(r=>setTimeout(r,ms));
let S=null;const cur=()=>S.seats[S.turn],pname=p=>S.names[p]||NAMES[p];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CN=['Rojo','Azul','Amarillo','Verde'];
const AVATARS=['avatars/avatar1.webp','avatars/avatar2.webp','avatars/avatar3.webp'];
let selectedAvatar=0,avatarByColor={};
let cfg={n:2,names:['','','',''],cols:[0,2,1,3],avatars:[0,1,2,0]};
function renderHomeAvatars(){
 const box=$('homeAvatars');box.innerHTML='';
 AVATARS.forEach((src,i)=>{const b=document.createElement('button');b.type='button';b.className='avatar-choice'+(selectedAvatar===i?' on':'');b.setAttribute('aria-label','Avatar '+(i+1));const im=document.createElement('img');im.src=src;im.alt='Avatar '+(i+1);b.appendChild(im);b.onclick=()=>{selectedAvatar=i;renderHomeAvatars()};box.appendChild(b)});
}
function setN(n){cfg.n=n;cfg.cols=n==2?[0,2,1,3]:[0,1,2,3];renderSetup()}
function setCol(i,c){const j=cfg.cols.indexOf(c);[cfg.cols[i],cfg.cols[j]]=[cfg.cols[j],cfg.cols[i]];renderSetup()}
function renderSetup(){$('cnt').innerHTML=[2,3,4].map(n=>`<button class="${cfg.n==n?'pri':''}" onclick="setN(${n})">${n}</button>`).join('');
 $('rows').innerHTML=[...Array(cfg.n)].map((_,i)=>`<div class="prow"><input maxlength="14" placeholder="Jugador ${i+1}" value="${esc(cfg.names[i])}" oninput="cfg.names[${i}]=this.value"><span class="sw">${[0,1,2,3].map(c=>`<button class="swb ${cfg.cols[i]==c?'on':''}" title="${CN[c]}" style="background:${PC[c]}" onclick="setCol(${i},${c})">${ANI[c]}</button>`).join('')}</span><select aria-label="Avatar de jugador ${i+1}" onchange="cfg.avatars[${i}]=Number(this.value)">${AVATARS.map((a,j)=>`<option value="${j}" ${cfg.avatars[i]===j?'selected':''}>Avatar ${j+1}</option>`).join('')}</select></div>`).join('')}
function begin(){const names={};cfg.cols.slice(0,cfg.n).forEach((c,i)=>names[c]=(cfg.names[i].trim()||'Jugador '+(i+1)).slice(0,14));
 MODE='local';avatarByColor={};cfg.cols.slice(0,cfg.n).forEach((c,i)=>avatarByColor[c]=cfg.avatars[i]);L=E.mk(cfg.cols.slice(0,cfg.n),names);startGame(E.snap(L))}
function toggleRules(){$('rules').classList.toggle('hide')}
/* ---- red ---- */
let MODE='local',L=null,MY=null,ROOM=null,ws=null,QUEUE=Promise.resolve(),pref=0;
const SAVE='parques-sala';
function show(id){['home','lobby','setup'].forEach(x=>$(x).classList.toggle('hide',x!==id))}
function showLocal(){show('setup');renderSetup()}
function showHome(){show('home')}
function setErr(s){$('err').textContent=s||''}
function banner(s){const b=$('net');b.textContent=s;b.classList.toggle('hide',!s)}
function homeSw(){$('mySw').innerHTML=[0,1,2,3].map(c=>`<button class="swb ${pref==c?'on':''}" style="background:${PC[c]}" title="${CN[c]}" onclick="pref=${c};homeSw()">${ANI[c]}</button>`).join('')}
const myName=()=>($('myName').value.trim()||'Jugador').slice(0,14);
const send=o=>{if(ws&&ws.readyState===1){ws.send(JSON.stringify(o));return true}return false};
function openWS(first){if(ws){const o=ws;ws=null;o.close()}
 const w=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host);ws=w;
 w.onopen=()=>{if(ws===w&&first)first()};
 w.onmessage=e=>{if(ws===w)onMsg(JSON.parse(e.data))};
 w.onclose=()=>{if(ws!==w)return;ws=null;
  if(ROOM){banner('Reconectando…');setTimeout(()=>openWS(()=>send({t:'rejoin',code:ROOM,id:MY.id})),2000)}else setErr('No se pudo conectar con el servidor.')}}
function createRoom(){MODE='online';setErr('');openWS(()=>send({t:'create',name:myName(),color:pref,avatar:selectedAvatar}))}
function joinRoom(){const c=$('joinCode').value.trim().toUpperCase();if(c.length!=4)return setErr('Escribe el código de 4 letras.');
 MODE='online';setErr('');openWS(()=>send({t:'join',code:c,name:myName(),color:pref,avatar:selectedAvatar}))}
function leave(){try{localStorage.removeItem(SAVE)}catch(e){}ROOM=null;if(ws){const o=ws;ws=null;o.close()}location.href=location.pathname}
function copyLink(){const u=location.origin+location.pathname+'?sala='+ROOM,b=$('lcopy');
 (navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>{b.textContent='¡Enlace copiado!'},()=>{b.textContent=u});setTimeout(()=>{b.textContent='Copiar enlace para invitar'},3000)}
function renderLobby(m){avatarByColor={};m.players.forEach(p=>avatarByColor[p.color]=p.avatar||0);const me=m.players.find(p=>p.id===MY.id);if(!me)return;MY.color=me.color;MY.host=me.host;
 $('lcode').textContent=m.code;
 $('lplayers').innerHTML=m.players.map(p=>`<div class="prow"><img class="player-avatar" src="${AVATARS[p.avatar||0]}" alt="Avatar"><div style="flex:1;text-align:left">${esc(p.name)}${p.id===MY.id?' (tú)':''}${p.host?' 👑':''}${p.on?'':' · desconectado'}</div></div>`).join('');
 $('lsw').innerHTML=[0,1,2,3].map(c=>{const taken=m.players.some(p=>p.color===c&&p.id!==MY.id);return `<button class="swb ${MY.color==c?'on':''}" style="background:${PC[c]}" ${taken?'disabled':''} onclick="send({t:'color',color:${c}})">${ANI[c]}</button>`}).join('');
 $('lstart').classList.toggle('hide',!me.host);$('lstart').disabled=m.players.length<2;$('lwait').classList.toggle('hide',me.host)}
function onMsg(m){switch(m.t){
 case'joined':ROOM=m.code;MY={id:m.id};banner('');try{localStorage.setItem(SAVE,JSON.stringify({code:m.code,id:m.id}))}catch(e){}break;
 case'lobby':if(MY){if(!S)show('lobby');renderLobby(m)}break;
 case'start':QUEUE=Promise.resolve();startGame(m.state);break;
 case'ev':play(m.events);break;
 case'err':if(m.fatal){try{localStorage.removeItem(SAVE)}catch(e){}ROOM=null;MY=null;banner('');if(ws){const o=ws;ws=null;o.close()}show('home');setErr(m.text)}else{if(S)S.wait=false;banner(m.text);setTimeout(()=>banner(''),2000)}break}}
function startGame(st){S=Object.assign({ov:{},pop:null,busy:false,wait:false,rolling:false,sel:null,dockP:undefined},JSON.parse(JSON.stringify(st)));
 ['home','lobby','setup'].forEach(x=>$(x).classList.add('hide'));$('game').classList.remove('hide');$('win').classList.add('hide');
 [0,1,2,3].forEach(c=>{const b=$('b'+c),on=S.seats.includes(c);b.style.visibility=on?'visible':'hidden';
  b.innerHTML=on?`<div class="av" style="--c:${PC[c]}"><img src="${AVATARS[avatarByColor[c]||0]}" style="width:100%;height:100%;object-fit:cover" alt=""></div><div class="nm">${esc(S.names[c])}${MODE==='online'&&MY&&MY.color===c?' (tú)':''}<small id="n${c}"></small></div>`:''});
 render()}
/* ---- dados ---- */
const FACE=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
function renderDice(){const box=$('dice');
 if(!box.children.length)box.innerHTML=[0,1].map(i=>`<div class="die" onclick="dieClick(${i})">${'<i></i>'.repeat(9)}</div>`).join('');
 [0,1].forEach(i=>{const d=box.children[i],v=S.dice[i];[...d.children].forEach((e,k)=>e.className=v&&FACE[v].includes(k)?'p':'');
  d.classList.toggle('rolling',S.rolling);d.classList.toggle('hint',S.phase==='roll'&&!S.busy&&canAct());
  d.classList.toggle('used',S.used[i]&&!S.rolling&&S.phase!=='roll');d.classList.toggle('sel',S.sel===i)});
}
function dieClick(i){if(S&&!S.busy&&S.phase==='roll'&&canAct())act({t:'roll'})}
function options(){const o=[];S.used.forEach((u,i)=>{if(!u)o.push({sel:i,val:S.dice[i],idx:[i]})});
 if(!S.used[0]&&!S.used[1])o.push({sel:'sum',val:S.dice[0]+S.dice[1],idx:[0,1]});return o}
const optFor=s=>s==null?null:options().find(o=>o.sel===s)||null;
function legal(p,i,v){const g=S.pcs[p][i];if(g<0)return v===5;return g+v<=FINAL}
const anyLegal=o=>[0,1,2,3].some(i=>legal(cur(),i,o.val));
const eligible=()=>[0,1,2,3].filter(i=>S.pcs[cur()][i]<=63);
const canAct=()=>S&&!S.wait&&(MODE==='online'?!!ws&&MY&&S.seats[S.turn]===MY.color:true);
function act(a){if(!S||S.busy||S.wait)return;
 if(MODE==='online'){if(!send(a)){banner('Sin conexión…');return}S.wait=true;return}
 const ev=a.t==='roll'?E.doRoll(L):a.t==='choose'?E.doChoose(L,a.i,a.sel):E.doLap(L,a.i);if(ev)play(ev)}
function play(ev){QUEUE=QUEUE.then(()=>run(ev));return QUEUE}
async function run(ev){S.busy=true;S.wait=false;S.pop=null;render();
 for(const e of ev)await step(e);
 S.busy=false;render()}
async function step(e){switch(e.t){
 case'dice':S.rolling=true;S.used=[true,true];S.msg='';
  for(let k=0;k<11;k++){S.dice=[r6(),r6()];renderDice();await sleep(60)}
  S.dice=e.dice;S.used=[false,false];S.rolling=false;renderDice();
  document.querySelectorAll('.die').forEach(d=>{d.classList.add('land');setTimeout(()=>d.classList.remove('land'),350)});break;
 case'used':e.idx.forEach(k=>S.used[k]=true);renderDice();break;
 case'msg':S.msg=e.text;render();break;
 case'pause':await sleep(e.ms);break;
 case'move':await moveTo(e.p,e.i,e.to);break;
 case'kill':sendJail(e.q,e.i);await sleep(120);break;
 case'lap':{const p=e.p,i=e.i,c=(START[p]+S.pcs[p][i])%68,key=p+'-'+i,pts=[];
  for(let k=0;k<=68;k++)pts.push(RING[(c+k)%68]);
  await tween(key,pts,55,8,k=>{e.kills.filter(x=>x.k===k).forEach(x=>sendJail(x.q,x.i))});delete S.ov[key];break}
 case'sync':Object.assign(S,JSON.parse(JSON.stringify(e.state)));break}}
/* ---- animación ---- */
function tween(key,pts,step,hop,cb){return new Promise(res=>{const n=pts.length-1,T=step*n,t0=performance.now();let last=0;
 (function f(now){const P=Math.min((now-t0)/T,1),E=cb?P:(P<.5?2*P*P:1-2*(1-P)*(1-P)),s=E*n,seg=Math.min(Math.floor(s),n-1),u=s-seg,a=pts[seg],b=pts[seg+1];
  S.ov[key]={x:a[0]+(b[0]-a[0])*u,y:a[1]+(b[1]-a[1])*u-Math.sin(Math.PI*u)*hop};
  if(cb)while(last<Math.floor(s)){last++;cb(last)}
  draw();if(P>=1)res();else requestAnimationFrame(f)})(t0)})}
async function moveTo(p,i,ng){const g=S.pcs[p][i],key=p+'-'+i,pts=[];
 for(let q=g;q<=ng;q++)pts.push(ptG(p,i,q));
 S.pcs[p][i]=ng;await tween(key,pts,pts.length>9?65:120,26);delete S.ov[key]}
function sendJail(q,i){const key=q+'-'+i,g=S.pcs[q][i],from=ptG(q,i,g),to=ptG(q,i,-1);S.pcs[q][i]=-1;
 tween(key,[from,to],550,60).then(()=>{delete S.ov[key];draw()})}
/* ---- jugadas ---- */
function pick(i){if(S.busy||!canAct())return;const p=cur();
 if(S.phase==='lap'){if(S.pcs[p][i]>63)return;S.pop=null;return act({t:'lap',i})}
 if(S.phase!=='move')return;
 const c=options().filter(o=>legal(p,i,o.val));
 if(!c.length){S.msg='Esa ficha no puede moverse ahora.';S.pop=null;return render()}
 if(c.length==1){S.pop=i;return choose(c[0].sel)}
 S.pop=S.pop===i?null:i;S.msg='Elige cuánto avanza esta ficha.';render()}
function choose(sel){if(S.busy||S.pop==null||S.phase!=='move')return;const i=S.pop;S.pop=null;act({t:'choose',i,sel})}
/* ---- dibujo ---- */
function render(){const p=cur(),over=S.phase==='over';
 S.seats.forEach(c=>{$('n'+c).textContent=S.pcs[c].filter(x=>x==FINAL).length+'/4 en el centro';$('b'+c).classList.toggle('act',c==p&&!over)});
 if(S.dockP!==p){S.dockP=p;const a=$('curAv');a.style.setProperty('--c',PC[p]);a.innerHTML='<img src=\"'+AVATARS[avatarByColor[p]||0]+'\" style=\"width:100%;height:100%;object-fit:cover;border-radius:15px\" alt=\"\">';$('curNm').textContent=pname(p)}
 $('tip').textContent=over?'':S.busy?S.msg:!canAct()&&MODE==='online'?'Turno de '+pname(p)+'…':S.phase==='roll'?'👆 Toca los dados para tirar':S.msg;
 renderDice();draw();renderPop();
 if(over){const w=$('winAv');w.style.setProperty('--c',PC[p]);w.innerHTML='<img src=\"'+AVATARS[avatarByColor[p]||0]+'\" style=\"width:100%;height:100%;object-fit:cover;border-radius:50%\" alt=\"\">';$('winTxt').textContent='¡Ganó '+pname(p)+'!';$('win').classList.remove('hide')}}
function renderPop(){const el=$('pop');if(!S||S.pop==null||S.busy||S.phase!=='move'){el.classList.add('hide');return}
 const p=cur(),v=visPos()[p+'-'+S.pop];if(!v){el.classList.add('hide');return}
 const W=cv.parentElement.clientWidth,sc=W/IW,below=v[1]<260;
 el.style.setProperty('--pc',PC[p]);el.style.setProperty('--pt',p==2?'#4a3a00':'#fff');
 el.innerHTML=options().map(o=>`<button class="chip" ${legal(p,S.pop,o.val)?'':'disabled'} onclick="choose(${JSON.stringify(o.sel)})">${o.val}${o.sel==='sum'?'<small>suma</small>':''}</button>`).join('')+'<button class="chip x" onclick="S.pop=null;render()">✕</button>';
 el.classList.toggle('below',below);el.classList.remove('hide');
 el.style.left=Math.min(Math.max(v[0]*sc,110),W-110)+'px';el.style.top=(v[1]*sc+(below?1:-1)*(36*sc+20))+'px'}
addEventListener('resize',()=>S&&renderPop());
function highlight(){if(!S||S.busy||!canAct()||S.phase==='roll'||S.phase==='over')return[];if(S.phase==='lap')return eligible();
 const p=cur(),use=options();return[0,1,2,3].filter(i=>use.some(x=>legal(p,i,x.val)))}
function visPos(){const groups={},out={};
 S.seats.forEach(p=>S.pcs[p].forEach((g,i)=>{const k=p+'-'+i;if(S.ov[k])return;const pt=ptG(p,i,g);(groups[pt[3]]=groups[pt[3]]||[]).push([p,i,pt])}));
 Object.values(groups).forEach(a=>a.forEach(([p,i,pt],j)=>{const o=(j-(a.length-1)/2)*62;out[p+'-'+i]=pt[2]=='h'?[pt[0]+o,pt[1]]:[pt[0],pt[1]+o]}));
 S.seats.forEach(p=>S.pcs[p].forEach((g,i)=>{const k=p+'-'+i;if(S.ov[k])out[k]=[S.ov[k].x,S.ov[k].y,1]}));return out}
const PD=['#9c0000','#004a80','#a68500','#006b36'],ANI=['🦊','🐼','🐯','🐸'];
function piece(p,x,y,lift){const r=33*(lift?1.15:1),cy=y-5;ctx.save();
 ctx.beginPath();ctx.ellipse(x,y+r*.6,r*.95,r*.42,0,0,7);ctx.fillStyle='#0005';ctx.fill();
 if(lift){ctx.shadowColor='#0008';ctx.shadowBlur=22;ctx.shadowOffsetY=16}
 ctx.beginPath();ctx.arc(x,cy,r+3,0,7);ctx.fillStyle='#fff';ctx.fill();ctx.shadowColor='transparent';
 const g=ctx.createRadialGradient(x-10,cy-14,3,x,cy,r);g.addColorStop(0,'#fff');g.addColorStop(.25,PC[p]);g.addColorStop(1,PD[p]);
 ctx.beginPath();ctx.arc(x,cy,r-1,0,7);ctx.fillStyle=g;ctx.fill();
 ctx.beginPath();ctx.arc(x,cy,r-10,0,7);ctx.fillStyle='#ffffff66';ctx.fill();
 ctx.font=(r*1.15|0)+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(ANI[p],x,cy+2);ctx.restore()}
function draw(){if(!S)return;ctx.setTransform(K,0,0,K,0,0);ctx.clearRect(0,0,IW,IH);
 if(img.complete&&img.naturalWidth)ctx.drawImage(img,0,0,IW,IH);
 const vp=visPos(),hl=highlight(),pl=cur(),pulse=Math.sin(performance.now()/160)*4;
 Object.entries(vp).filter(([k,v])=>!v[2]).forEach(([k,v])=>{const[p,i]=k.split('-').map(Number);piece(p,v[0],v[1],0);
  if(p==pl&&hl.includes(i)){ctx.beginPath();ctx.arc(v[0],v[1],52+pulse,0,7);ctx.lineWidth=8;ctx.strokeStyle=S.pop===i?'#3b82f6':'#ff9f0a';ctx.stroke();ctx.lineWidth=1}});
 Object.entries(vp).filter(([k,v])=>v[2]).forEach(([k,v])=>piece(+k[0],v[0],v[1],1))}
(function loop(){if(S&&!S.busy&&(S.phase==='move'||S.phase==='lap'))draw();requestAnimationFrame(loop)})();
cv.addEventListener('click',e=>{if(!S||S.busy||!canAct()||S.phase==='roll'||S.phase==='over')return;
 const r=cv.getBoundingClientRect(),mx=(e.clientX-r.left)/r.width*IW,my=(e.clientY-r.top)/r.height*IH,vp=visPos();
 let best=-1,bd=70;[0,1,2,3].forEach(i=>{const v=vp[cur()+'-'+i];if(!v)return;const d=Math.hypot(v[0]-mx,v[1]-my);if(d<bd){bd=d;best=i}});
 if(best>=0)pick(best);else if(S.pop!=null){S.pop=null;render()}});
renderSetup();homeSw();renderHomeAvatars();
(function init(){const q=(new URLSearchParams(location.search).get('sala')||'').toUpperCase().slice(0,4);if(q)$('joinCode').value=q;
 let sv=null;try{sv=JSON.parse(localStorage.getItem(SAVE)||'null')}catch(e){}
 if(sv&&(!q||q===sv.code)){ROOM=sv.code;MY={id:sv.id};MODE='online';banner('Conectando…');openWS(()=>send({t:'rejoin',code:sv.code,id:sv.id}))}})();
