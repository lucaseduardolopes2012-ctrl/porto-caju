// Trilha do Porto Caju no navegador: decodifica fora do jogo e repete sem emenda.
(()=>{const D={lobby:480/7,compra:480/13,mar:32,farol:0,vitoria:0,derrota:0},R=.12;let c,g,V=.49,at='',cur=null,ped=0,preso=false;const B={};
const ctx=()=>{if(!c){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;try{c=new A({sampleRate:32000})}catch(e){c=new A()}g=c.createGain();g.gain.value=V;g.connect(c.destination)}return c};
const pega=n=>B[n]||(B[n]=fetch('musica/'+n+'.mp3').then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}).then(b=>new Promise((o,e)=>c.decodeAudioData(b,o,e))).catch(e=>{delete B[n];throw e}));
const larga=(x,t)=>{if(!x)return;const k=c.currentTime;x.s.onended=null;x.g.gain.cancelScheduledValues(k);x.g.gain.setValueAtTime(x.g.gain.value,k);x.g.gain.linearRampToValueAtTime(0,k+t);x.s.stop(k+t+.02)};
const toca=(n,b,pos,gan,sobe)=>{const s=c.createBufferSource(),q=c.createGain(),L=D[n],k=c.currentTime;s.buffer=b;if(L){s.loop=true;s.loopStart=R;s.loopEnd=R+L}q.gain.setValueAtTime(sobe?0:gan,k);if(sobe)q.gain.linearRampToValueAtTime(gan,k+sobe);s.connect(q);q.connect(g);s.start(k,pos);cur={s,g:q,n,ini:k-pos,gan};
  if(n==='vitoria'||n==='derrota')s.onended=()=>{if(at===n)tri.vai('lobby',0,.62)}};
window.tri={vai(n,pos,gan){if(!ctx())return;if(n===at&&cur&&cur.n===n)return;at=n;const id=++ped,t0=c.currentTime;larga(cur,.55);cur=null;if(!n)return;
    if(n==='compra'){pega('farol').catch(()=>{});pega('mar').catch(()=>{});delete B.lobby}
    pega(n).then(b=>{if(id===ped)toca(n,b,pos+(n==='farol'?c.currentTime-t0:0),gan,D[n]?.7:0)}).catch(()=>{})},
  vol(v){V=v;if(ctx())g.gain.setTargetAtTime(v,c.currentTime,.05)},
  prende(v){preso=v;if(cur&&cur.n==='farol'&&v){larga(cur,.05);cur=null}},
  acerta(p){if(preso||at!=='farol'||!c)return;if(cur&&Math.abs(c.currentTime-cur.ini-p)<.25)return;const id=ped;pega('farol').then(b=>{if(id!==ped||p>=b.duration)return;larga(cur,.04);toca('farol',b,p,.45,.04)}).catch(()=>{})},
  estado(){return{at,ctx:c&&c.state,toca:cur&&cur.n,pos:cur&&c.currentTime-cur.ini}},no(){return g}};
const acorda=()=>{if(c&&c.state!=='running'&&!document.hidden)c.resume()};for(const e of['pointerdown','pointerup','touchend','keydown'])addEventListener(e,acorda,true);
document.addEventListener('visibilitychange',()=>{if(c)document.hidden?c.suspend():c.resume()})})();
