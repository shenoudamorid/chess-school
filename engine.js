// محرك الشطرنج: القوانين، التقييم، البحث. بيشتغل في الصفحة وفي Worker من نفس الملف
function Core(){
const b=new Int8Array(128); // 1..6 أبيض، 9..14 أسود: عسكري حصان فيل طابية وزير ملك
let stm=0,cast=15,ep=-1,half=0,h1=0,h2=0,sp=0;const kg=[4,116];
const S=new Int32Array(7*6000);
const ND=[33,31,18,14,-33,-31,-18,-14],KD=[1,-1,16,-16,17,15,-17,-15],BD=[17,15,-17,-15],RD=[1,-1,16,-16];
let seed=88172645;const rnd=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return seed|0};
const Z1=new Int32Array(2048),Z2=new Int32Array(2048);for(let i=0;i<2048;i++){Z1[i]=rnd();Z2[i]=rnd()}
const zc=1920,ze=1792,zs=1950;
const CM=new Uint8Array(128).fill(15);CM[0]=13;CM[7]=14;CM[4]=12;CM[112]=7;CM[119]=11;CM[116]=3;
const tog=(p,s)=>{const i=p*112+(s>>4)*8+(s&7);h1^=Z1[i];h2^=Z2[i]};
const zx=i=>{h1^=Z1[i];h2^=Z2[i]};
function reset(){b.fill(0);[4,2,3,5,6,3,2,4].forEach((p,f)=>{b[f]=p;b[16+f]=1;b[96+f]=9;b[112+f]=p|8});stm=0;cast=15;ep=-1;half=0;sp=0;kg[0]=4;kg[1]=116;h1=h2=0;for(let s=0;s<128;s++)if(!(s&136)&&b[s])tog(b[s],s);zx(zc+15)}
function att(s,by){
  if(s<0)return false; // دروس من غير ملك
  let d=by?16:-16,x;
  x=s+d-1;if(!(x&136)&&b[x]===(1|by))return true;x=s+d+1;if(!(x&136)&&b[x]===(1|by))return true;
  for(let i=0;i<8;i++){x=s+ND[i];if(!(x&136)&&b[x]===(2|by))return true;x=s+KD[i];if(!(x&136)&&b[x]===(6|by))return true}
  for(let i=0;i<8;i++){d=KD[i];x=s+d;while(!(x&136)){const p=b[x];if(p){if((p&8)===by){const t=p&7;if(t===5||t===(i<4?4:3))return true}break}x+=d}}
  return false}
const chk=()=>att(kg[stm>>3],stm^8);
const M=(f,t,pr,fl)=>f|t<<7|pr<<14|fl<<17;
function gen(caps){
  const o=[],us=stm,th=us^8;
  for(let s=0;s<120;s++){if(s&136){s+=7;continue}const p=b[s];if(!p||(p&8)!==us)continue;const t=p&7;
    if(t===1){const d=us?-16:16,r=s>>4,last=us?1:6,first=us?6:1;let x=s+d;
      if(!b[x]){if(r===last){o.push(M(s,x,5,0));if(!caps)o.push(M(s,x,2,0),M(s,x,4,0),M(s,x,3,0))}
        else if(!caps){o.push(M(s,x,0,0));if(r===first&&!b[x+d])o.push(M(s,x+d,0,8))}}
      for(const e of[-1,1]){x=s+d+e;if(x&136)continue;const c=b[x];
        if(c&&(c&8)===th){if(r===last)o.push(M(s,x,5,1),M(s,x,2,1),M(s,x,4,1),M(s,x,3,1));else o.push(M(s,x,0,1))}
        else if(x===ep&&ep>=0)o.push(M(s,x,0,3))}}
    else if(t===2||t===6){const D=t===2?ND:KD;for(let i=0;i<8;i++){const x=s+D[i];if(x&136)continue;const c=b[x];if(!c){if(!caps)o.push(M(s,x,0,0))}else if((c&8)===th)o.push(M(s,x,0,1))}
      if(t===6&&!caps){const k=us?4:1,q=us?8:2;
        if(cast&k&&!b[s+1]&&!b[s+2]&&!att(s,th)&&!att(s+1,th))o.push(M(s,s+2,0,4));
        if(cast&q&&!b[s-1]&&!b[s-2]&&!b[s-3]&&!att(s,th)&&!att(s-1,th))o.push(M(s,s-2,0,4))}}
    else{const a=t===3?4:0,z=t===4?4:8;for(let i=a;i<z;i++){const d=KD[i];let x=s+d;while(!(x&136)){const c=b[x];if(!c){if(!caps)o.push(M(s,x,0,0))}else{if((c&8)===th)o.push(M(s,x,0,1));break}x+=d}}}
  }return o}
function mk(m){
  const f=m&127,t=m>>7&127,pr=m>>14&7,fl=m>>17,us=stm,p=b[f];let c=b[t],i=sp*7;
  S[i]=m;S[i+1]=c;S[i+2]=cast;S[i+3]=ep;S[i+4]=half;S[i+5]=h1;S[i+6]=h2;sp++;
  if(ep>=0)zx(ze+(ep&7));zx(zc+cast);
  tog(p,f);b[f]=0;if(c)tog(c,t);
  if(fl&2){const x=t+(us?16:-16);tog(b[x],x);b[x]=0;c=1}
  const q=pr?pr|us:p;b[t]=q;tog(q,t);
  if(fl&4){const a=t>f?t+1:t-2,z=t>f?t-1:t+1,r=b[a];b[a]=0;b[z]=r;tog(r,a);tog(r,z)}
  if((p&7)===6)kg[us>>3]=t;
  cast&=CM[f]&CM[t];ep=-1;
  if(fl&8){const e=(1|us)^8;if((!((t-1)&136)&&b[t-1]===e)||(!((t+1)&136)&&b[t+1]===e)){ep=(f+t)>>1;zx(ze+(ep&7))}}
  half=(p&7)===1||c?0:half+1;zx(zc+cast);stm^=8;zx(zs);
  if(att(kg[us>>3],stm)){un();return false}return true}
function un(){
  sp--;const i=sp*7,m=S[i],f=m&127,t=m>>7&127,pr=m>>14&7,fl=m>>17;stm^=8;
  const p=pr?1|stm:b[t];b[f]=p;b[t]=S[i+1];
  if(fl&2)b[t+(stm?16:-16)]=1|(stm^8);
  if(fl&4){const a=t>f?t+1:t-2,z=t>f?t-1:t+1;b[a]=b[z];b[z]=0}
  if((p&7)===6)kg[stm>>3]=f;
  cast=S[i+2];ep=S[i+3];half=S[i+4];h1=S[i+5];h2=S[i+6]}
const legal=()=>gen(false).filter(m=>mk(m)&&(un(),true));
function reps(){let n=1;for(let k=sp-2;k>=0&&k>=sp-half;k-=2)if(S[k*7+5]===h1&&S[k*7+6]===h2)n++;return n}
const nm=s=>'abcdefgh'[s&7]+((s>>4)+1),uci=m=>nm(m&127)+nm(m>>7&127)+(m>>14&7?' .nbrq'[m>>14&7]:'');
function san(m){const f=m&127,t=m>>7&127,pr=m>>14&7,fl=m>>17,p=b[f]&7;let s;
  if(fl&4)s=t>f?'O-O':'O-O-O';
  else if(p===1)s=(fl&1?nm(f)[0]+'x':'')+nm(t)+(pr?'='+' .NBRQ'[pr]:'');
  else{let d='';const o=legal().filter(x=>(x>>7&127)===t&&(x&127)!==f&&(b[x&127]&7)===p).map(x=>x&127);
    if(o.length)d=!o.some(x=>(x&7)===(f&7))?nm(f)[0]:!o.some(x=>x>>4===f>>4)?nm(f)[1]:nm(f);
    s=' .NBRQK'[p]+d+(fl&1?'x':'')+nm(t)}
  mk(m);if(chk())s+=legal().length?'+':'#';un();return s}
function bare(c){let n=0;for(let s=0;s<120;s++)if(!(s&136)&&b[s]&&(b[s]&8)===c){const t=b[s]&7;if(t===1||t>3&&t<6)return false;if(t<4)n++}return n<2} // لون مايقدرش يعمل كش مات
function dead(){let mi=[];for(let s=0;s<120;s++)if(!(s&136)&&b[s]){const t=b[s]&7;if(t===6)continue;if(t===1||t>3)return false;mi.push([t,(s>>4)+s&1])}
  return mi.length<2||mi.every(x=>x[0]===3&&x[1]===mi[0][1])}
function state(){if(!legal().length)return chk()?'mate':'stale';if(half>=100)return'fifty';if(reps()>2)return'rep';if(dead())return'dead';return''}

// ---- التقييم ----
const T={1:[0,0,0,0,50,50,50,50,10,10,20,30,5,5,10,25,0,0,0,20,5,-5,-10,0,5,10,10,-20,0,0,0,0],
2:[-50,-40,-30,-30,-40,-20,0,0,-30,0,10,15,-30,5,15,20,-30,0,15,20,-30,5,10,15,-40,-20,0,5,-50,-40,-30,-30],
3:[-20,-10,-10,-10,-10,0,0,0,-10,0,5,10,-10,5,5,10,-10,0,10,10,-10,10,10,10,-10,5,0,0,-20,-10,-10,-10],
4:[0,0,0,0,5,10,10,10,-5,0,0,0,-5,0,0,0,-5,0,0,0,-5,0,0,0,-5,0,0,0,0,0,0,5],
5:[-20,-10,-10,-5,-10,0,0,0,-10,0,5,5,-5,0,5,5,-5,0,5,5,-10,0,5,5,-10,0,0,0,-20,-10,-10,-5],
6:[-30,-40,-40,-50,-30,-40,-40,-50,-30,-40,-40,-50,-30,-40,-40,-50,-20,-30,-30,-40,-10,-20,-20,-20,20,20,0,0,20,30,10,0],
7:[-50,-40,-30,-20,-30,-20,-10,0,-30,-10,20,30,-30,-10,30,40,-30,-10,30,40,-30,-10,20,30,-30,-30,0,0,-50,-30,-30,-30],
8:[0,0,0,0,90,90,90,90,55,55,50,50,30,30,25,25,15,15,10,10,5,5,5,5,0,0,0,0,0,0,0,0]};
const VM=[0,100,320,335,500,950,0],VE=[0,115,300,325,530,960,0],MG=[],EG=[];
for(let p=1;p<7;p++)for(const c of[0,8]){const g=MG[p|c]=new Int16Array(128),e=EG[p|c]=new Int16Array(128);
  for(let r=0;r<8;r++)for(let f=0;f<8;f++){const i=(c?r:7-r)*4+(f<4?f:7-f);g[r*16+f]=VM[p]+T[p][i];e[r*16+f]=VE[p]+T[p===6?7:p===1?8:p][i]}}
const PH=[0,0,1,1,2,4,0],pf=[new Int8Array(10),new Int8Array(10)],far=[new Int8Array(10),new Int8Array(10)],PS=new Int16Array(20),RS=new Int16Array(24);
const PB=[0,5,10,20,35,60,100,0];
function ev(){
  let mg=0,eg=0,ph=0,np=0,nr=0,bw=0,bb=0;
  pf[0].fill(0);pf[1].fill(0);far[0].fill(9);far[1].fill(-1); // far: أقرب عسكري للخلف في كل عمود
  for(let s=0;s<120;s++){if(s&136){s+=7;continue}const p=b[s];if(!p)continue;const t=p&7,c=p&8,g=c?-1:1;
    mg+=g*MG[p][s];eg+=g*EG[p][s];ph+=PH[t];
    if(t===1){const f=(s&7)+1,r=s>>4;PS[np++]=s;if(c){pf[1][f]++;if(r>far[1][f])far[1][f]=r}else{pf[0][f]++;if(r<far[0][f])far[0][f]=r}}
    else if(t===3||t===4||t===2){let n=0;
      if(t===2){for(let i=0;i<8;i++){const x=s+ND[i];if(!(x&136)&&!b[x])n++}n-=4}
      else{if(t===3)c?bb++:bw++;else RS[nr++]=s;const a=t===3?4:0;for(let i=a;i<a+4;i++){const d=KD[i];let x=s+d;while(!(x&136)&&!b[x]){n++;x+=d}}n-=t===3?6:7}
      mg+=g*n*3;eg+=g*n*4}}
  if(bw>1){mg+=30;eg+=45}if(bb>1){mg-=30;eg-=45}
  for(let i=0;i<np;i++){const s=PS[i],c=b[s]>>3,g=c?-1:1,f=(s&7)+1,r=s>>4,e=c^1;
    if(!pf[c][f-1]&&!pf[c][f+1]){mg-=g*12;eg-=g*14}if(pf[c][f]>1){mg-=g*8;eg-=g*14}
    const ok=c?far[0][f]>=r&&far[0][f-1]>=r&&far[0][f+1]>=r:far[1][f]<=r&&far[1][f-1]<=r&&far[1][f+1]<=r;
    if(ok){const k=PB[c?7-r:r];mg+=g*(k>>1);eg+=g*k;const st2=s+(c?-16:16);if(b[st2])eg-=g*(k>>1)}}
  for(let i=0;i<nr;i++){const s=RS[i],c=b[s]>>3,f=(s&7)+1;if(!pf[c][f]){const v=pf[c^1][f]?12:24;mg+=c?-v:v}}
  for(const c of[0,1]){const k=kg[c],f=k&7,d=c?-16:16;let v=0;for(let x=-1;x<2;x++){const y=k+d+x;if(f+x<0||f+x>7){continue}if(!(y&136)&&b[y]===(1|c<<3))v+=12;else if(!((y+d)&136)&&b[y+d]===(1|c<<3))v+=6;if(!pf[c][f+x+1])v-=14}mg+=c?-v:v}
  if(ph>24)ph=24;
  if(ph<12&&Math.abs(eg)>350){ // زق الملك الخسران للطرف وقرب ملكك
    const w=eg>0?0:1,l=kg[w^1],q=kg[w],cd=Math.max(Math.abs((l&7)-3.5),Math.abs((l>>4)-3.5)),ds=Math.abs((l&7)-(q&7))+Math.abs((l>>4)-(q>>4)),v=(cd*14+(14-ds)*5)|0;eg+=w?-v:v}
  const v=(mg*ph+eg*(24-ph))/24|0;return(stm?-v:v)+8}

// ---- البحث ----
const MATE=30000,SZ=1<<19,K1=new Int32Array(SZ),K2=new Int32Array(SZ),TM=new Int32Array(SZ),TS=new Int16Array(SZ),TD=new Int8Array(SZ),TF=new Uint8Array(SZ);
let nodes=0,stop=false,dl=0,rb=0,kl=new Int32Array(256),hi=new Int32Array(2048);
const now=()=>performance.now();
const hx=m=>(b[m&127]<<7)|(m>>7&127);
function score(l,tm,ply){const o=new Int32Array(l.length);for(let i=0;i<l.length;i++){const m=l[i];
  o[i]=m===tm?1e9:m>>17&1?1e8+(b[m>>7&127]&7||1)*1000-(b[m&127]&7)*10+(m>>14&7)*900:m>>14&7?9e7+(m>>14&7):m===kl[ply*2]?8e7:m===kl[ply*2+1]?7e7:hi[hx(m)]}return o}
function pick(l,o,i){let k=i;for(let j=i+1;j<l.length;j++)if(o[j]>o[k])k=j;if(k!==i){let t=l[i];l[i]=l[k];l[k]=t;t=o[i];o[i]=o[k];o[k]=t}return l[i]}
function qs(a,z,ply){
  if((++nodes&1023)===0&&now()>dl)stop=true;if(stop)return 0;
  const e=ev();if(ply>90)return e;if(e>=z)return e;if(e>a)a=e;let best=e;
  const l=gen(true),o=score(l,0,0);
  for(let i=0;i<l.length;i++){const m=pick(l,o,i),v=VM[b[m>>7&127]&7]||100;if(e+v+200<a&&!(m>>14&7))continue;
    if(!mk(m))continue;const s=-qs(-z,-a,ply+1);un();if(stop)return 0;if(s>best){best=s;if(s>a){a=s;if(s>=z)break}}}
  return best}
function big(){for(let s=0;s<120;s++)if(!(s&136)&&b[s]&&(b[s]&8)===stm){const t=b[s]&7;if(t>1&&t<6)return true}return false}
function find(d,a,z,ply,nul){
  if((++nodes&1023)===0&&now()>dl)stop=true;if(stop)return 0;
  if(ply&&(half>=100||reps()>1))return 0;
  const c=chk();if(c)d++;if(d<=0)return qs(a,z,ply);if(ply>80)return ev();
  const i0=(h1>>>0)%SZ;let tm=0;
  if(K1[i0]===h1&&K2[i0]===h2){tm=TM[i0];if(ply&&TD[i0]>=d){let s=TS[i0];if(s>29000)s-=ply;else if(s<-29000)s+=ply;const f=TF[i0];if(f===1||f===2&&s>=z||f===3&&s<=a)return s}}
  if(!c&&nul&&d>=3&&z<29000&&big()&&ev()>=z){
    const i=sp*7;S[i]=0;S[i+1]=0;S[i+2]=cast;S[i+3]=ep;S[i+4]=half;S[i+5]=h1;S[i+6]=h2;sp++;
    if(ep>=0)zx(ze+(ep&7));ep=-1;half=0;stm^=8;zx(zs);
    const s=-find(d-3,-z,-z+1,ply+1,false);
    sp--;stm^=8;ep=S[i+3];half=S[i+4];h1=S[i+5];h2=S[i+6];if(stop)return 0;if(s>=z)return z}
  const l=gen(false),o=score(l,tm,ply);let n=0,best=-MATE,bm=0,a0=a;
  for(let i=0;i<l.length;i++){const m=pick(l,o,i),quiet=!(m>>17&1)&&!(m>>14&7),h=hx(m);if(!mk(m))continue;n++;let s;
    if(n===1)s=-find(d-1,-z,-a,ply+1,true);
    else{const r=d>=3&&n>4&&quiet&&!c&&!chk()?(n>12&&d>4?2:1):0;s=-find(d-1-r,-a-1,-a,ply+1,true);if(s>a&&r)s=-find(d-1,-a-1,-a,ply+1,true);if(s>a&&s<z)s=-find(d-1,-z,-a,ply+1,true)}
    un();if(stop)return 0;
    if(s>best){best=s;bm=m;if(s>a){a=s;if(!ply)rb=m;if(s>=z){if(quiet){if(kl[ply*2]!==m){kl[ply*2+1]=kl[ply*2];kl[ply*2]=m}hi[h]+=d*d;if(hi[h]>5e7)for(let k=0;k<2048;k++)hi[k]>>=2}break}}}}
  if(!n)return c?-MATE+ply:0;
  K1[i0]=h1;K2[i0]=h2;TM[i0]=bm;TD[i0]=d;TF[i0]=best>=z?2:best>a0?1:3;TS[i0]=best>29000?best+ply:best<-29000?best-ply:best;
  return best}
const BOOK=`e2e4 e7e5 g1f3 b8c6 f1b5 a7a6 b5a4 g8f6 e1g1 f8e7|e2e4 e7e5 g1f3 b8c6 f1c4 f8c5 c2c3 g8f6 d2d3 d7d6|e2e4 e7e5 g1f3 g8f6 f3e5 d7d6 e5f3 f6e4 d2d4 d6d5|e2e4 c7c5 g1f3 d7d6 d2d4 c5d4 f3d4 g8f6 b1c3 a7a6|e2e4 c7c5 g1f3 b8c6 d2d4 c5d4 f3d4 g8f6 b1c3 e7e5|e2e4 e7e6 d2d4 d7d5 b1c3 g8f6 c1g5 f8e7|e2e4 c7c6 d2d4 d7d5 b1c3 d5e4 c3e4 c8f5 e4g3 f5g6|e2e4 d7d5 e4d5 d8d5 b1c3 d5a5 d2d4 g8f6|d2d4 d7d5 c2c4 e7e6 b1c3 g8f6 c1g5 f8e7 e2e3 e8g8|d2d4 d7d5 c2c4 c7c6 g1f3 g8f6 b1c3 d5c4 a2a4 c8f5|d2d4 g8f6 c2c4 g7g6 b1c3 f8g7 e2e4 d7d6 g1f3 e8g8|d2d4 g8f6 c2c4 e7e6 b1c3 f8b4 e2e3 e8g8|d2d4 d7d5 g1f3 g8f6 c1f4 c7c5 e2e3 b8c6|c2c4 e7e5 b1c3 g8f6 g1f3 b8c6|g1f3 d7d5 g2g3 g8f6 f1g2 e7e6 e1g1 f8e7`.split('|').map(l=>l.split(' '));
// ---- أي وضع: FEN، أو 64 مربع بترتيب a1..h8 ----
const sq=i=>(i>>3)*16+(i&7);
function from(f){if(!f)return reset();const[p,t,c='-',e='-',h='0']=f.split(' ');b.fill(0);sp=0;h1=h2=0;kg[0]=kg[1]=-1;
  p.split('/').forEach((l,i)=>{let x=0;for(const k of l)if(+k)x+=+k;else{const n=' pnbrqk'.indexOf(k.toLowerCase())|(k===k.toLowerCase()?8:0),s=(7-i)*16+x++;b[s]=n;tog(n,s);if((n&7)===6)kg[n>>3]=s}});
  stm=t==='b'?8:0;cast=(c.includes('K')?1:0)|(c.includes('Q')?2:0)|(c.includes('k')?4:0)|(c.includes('q')?8:0);ep=e==='-'?-1:(e.charCodeAt(0)-97)+(e[1]-1)*16;half=+h||0;
  zx(zc+cast);if(ep>=0)zx(ze+(ep&7));if(stm)zx(zs)}
const place=()=>Array.from({length:64},(_,i)=>b[sq(i)]);
function fen(){let o='';for(let r=7;r>=0;r--){let e=0;for(let f=0;f<8;f++){const p=b[r*16+f];if(!p){e++;continue}if(e){o+=e;e=0}const l=' pnbrqk'[p&7];o+=p&8?l:l.toUpperCase()}if(e)o+=e;if(r)o+='/'}
  const c=(cast&1?'K':'')+(cast&2?'Q':'')+(cast&4?'k':'')+(cast&8?'q':'');return`${o} ${stm?'b':'w'} ${c||'-'} ${ep>=0?nm(ep):'-'} ${half} 1`}
function load(ms,f){from(f);for(const m of ms)mk(m)}
const LV=[{d:1,n:150,slip:.32},{d:2,n:75,slip:.1},{d:3,n:22,slip:0},{d:7,ms:700},{d:50,ms:2400}];
function best(ms,lvl,cap,f){ // ms: النقلات من بداية الدور أو من الوضع f
  from(f);const u=[];for(const m of ms){u.push(uci(m));mk(m)}
  const L=legal();if(L.length<2)return L[0]||0;
  if(lvl>1&&!f){const c=BOOK.filter(l=>l.length>u.length&&u.every((x,i)=>l[i]===x)).map(l=>l[u.length]);if(c.length){const w=c[Math.random()*c.length|0],m=L.find(x=>uci(x)===w);if(m)return m}}
  const o=LV[lvl];nodes=0;stop=false;kl.fill(0);hi.fill(0);
  if(!o.ms){dl=now()+3000;let bm=L[0],bs=-1e9;for(const m of L){mk(m);let s=-find(o.d-1,-MATE,MATE,1,false);un();if(stop)break;s+=Math.random()*(Math.random()<o.slip?520:o.n);if(s>bs){bs=s;bm=m}}return bm}
  dl=now()+Math.min(o.ms,cap||1e9);rb=0;let bm=L[0];
  for(let d=1;d<=o.d;d++){rb=0;const s=find(d,-MATE,MATE,0,true);if(rb)bm=rb;if(stop||Math.abs(s)>29000)break}
  return bm}
// تحليل بأقصى قوة لوقت محدد: أحسن نقلة، التقييم لصاحب الدور، والخط المتوقع
function study(ms,cap,f){load(ms,f);const L=legal();if(!L.length)return{m:0,s:chk()?-MATE:0,pv:[],d:0};if(half>=100||reps()>2||dead())return{m:L[0],s:0,pv:[],d:0};
  nodes=0;stop=false;kl.fill(0);hi.fill(0);dl=now()+cap;let bm=L[0],s=0,d=1,dd=0;
  for(;d<30;d++){rb=0;const v=find(d,-MATE,MATE,0,true);if(rb)bm=rb;if(stop)break;s=v;dd=d;if(Math.abs(v)>MATE-d-1)break}
  const pv=[bm];mk(bm);for(let i=1;i<6;i++){const k=(h1>>>0)%SZ;if(K1[k]!==h1||K2[k]!==h2||!TM[k]||!legal().includes(TM[k]))break;pv.push(TM[k]);mk(TM[k])}
  return{m:bm,s,pv,d:dd}}
// كسب أو خسارة الأكل على مربع واحد لو كل طرف كمّل بأرخص قطعة
const PV=[0,1,3,3,5,9,99];
function see(s){let g=0,bm=0,bv=1e9;for(const m of legal())if((m>>7&127)===s&&m>>17&1&&PV[b[m&127]&7]<bv){bv=PV[b[m&127]&7];bm=m}
  if(bm){const c=PV[b[s]&7]||1;mk(bm);g=Math.max(0,c-see(s));un()}return g}
// قطع اللون c اللي ممكن تتاكل بمكسب
function risk(c){const f=fen(),o=[];if(kg[0]<0||kg[1]<0)return o;const p=f.split(' ');p[1]=c?'w':'b';p[3]='-';const keep=[sp];const K=Core.scratch||(Core.scratch=Core());K.from(p.join(' '));if(K.attKing())return o;
  for(let i=0;i<64;i++){const x=b[sq(i)];if(x&&(x&8)===c&&(x&7)!==6){const v=K.see(sq(i));if(v>0)o.push({s:sq(i),v})}}return o}
const attKing=()=>att(kg[(stm^8)>>3],stm); // اللي مش عليه الدور في كش
const hits=(s,by)=>att(s,by);
function perft(d){if(!d)return 1;let n=0;for(const m of gen(false))if(mk(m)){n+=perft(d-1);un()}return n}
reset();
return{from,place,fen,study,see,risk,attKing,hits,PV,b,reset,mk,un,legal,san,uci,nm,state,chk,bare,best,load,perft,turn:()=>stm,king:()=>kg[stm>>3],info:()=>nodes}}
if(typeof document==='undefined'&&typeof postMessage==='function'&&typeof module==='undefined'){const C=Core();onmessage=e=>{const d=e.data;postMessage({id:d.id,r:d.t==='best'?{m:C.best(d.ms,d.lvl,d.cap,d.f)}:C.study(d.ms,d.cap,d.f)})}}
if(typeof module!=='undefined')module.exports=Core;
