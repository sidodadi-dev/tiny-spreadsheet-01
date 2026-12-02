import fs from'node:fs';
const v=process.env,I=v.MAKEFUN_INPUT_DIR??'/input',O=v.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),e=v=>v&&v.e,fl=Math.floor,V='#VALUE!',Z='#NUM!',A='#N/A',D='#DIV/0!';
const K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,at=s=>[s.charCodeAt(0)-64,+s.slice(1)],P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function parse(src){const ts=[];let m,i=0;K.lastIndex=0;while(K.lastIndex<src.length&&(m=K.exec(src)))ts.push(m);
const op=v=>ts[i]?.[5]===v;
const ex=m=>{let a=prim();for(;op('%');i++)a=['p',a];while(ts[i]&&P[ts[i][5]]>=m){const o=ts[i++][5];a=['b',o,a,ex(P[o]+1)]}return a};
const prim=()=>{if(op('-')||op('+'))return['n',ts[i++][5],prim()];const t=ts[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(at);return['g',[Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])],p===q]}
if(t[4]){const w=t[4].toUpperCase();if(!op('('))return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['m',w];const a=[];for(i++;!op(')');op(',')&&i++)a.push(ex(1));i++;return['f',w,a]}
const z=ex(1);i++;return z};
return ex(1)}
const EP=25569,sd=(y,m,d)=>{const t=new Date(0);t.setUTCFullYear(y,m-1,d);return t.getTime()/864e5+EP},cv=s=>{const t=new Date((s-EP)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]};
const N=v=>typeof v==='number'?v:v===null?0:e(v)?v:typeof v==='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:E(V))(/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v)),T=v=>typeof v==='string'?v:v===null?'':e(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15)||0),B=v=>typeof v==='boolean'?v:e(v)?v:v===null?false:typeof v==='number'?v!==0:/^true$/i.test(v)?true:/^false$/i.test(v)?false:E(V),R=v=>typeof v==='number'?0:typeof v==='string'?1:2,Q=(a,b)=>{if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false;if(b===null)b=typeof a==='number'?0:typeof a==='string'?'':false;const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0},Y=x=>Number.isFinite(x)?x:E(Z),W=v=>e(v)?v:Math.trunc(v),ck=(a,l,h)=>a.length<l||a.length>h;
function wb(text){const M={},fr=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r};
if(s[0]==='='){x.a=parse(s.slice(1));x.f=1;fr.push([ref,c,r])}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M[r*32+c]=x}
const circ=new Set(),st=[];
const get=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.f)return x.v;if(circ.has(x))return E('#CIRC!');if(x.v!==undefined)return x.v;const k=st.indexOf(x);if(k>=0){for(const w of st.slice(k))circ.add(w);return E('#CIRC!')}st.push(x);const v=ev(x.a);st.pop();x.v=circ.has(x)?E('#CIRC!'):v===null?0:v;return x.v},all=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o},J=n=>n[0]==='g'?n[1]:null,U=a=>{const o=[];for(const n of a){const q=J(n);if(q){for(const v of all(q)){if(typeof v==='number')o.push(v);else if(e(v))return v}}else{const v=N(ev(n));if(e(v))return v;o.push(v)}}return o},L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||e(x)||R(x)!==R(v))continue;const o=Q(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f},G=(a,f)=>{const x=U(a);return e(x)?x:f(x)},lv=a=>{const v=ev(a[0]);if(e(v))return v;if(v===null)return E(A);const q=J(a[1]);if(!q)return E(V);return[v,q]};
function ev(n){const k=n[0];
if(k==='l')return n[1];
if(k==='g')return n[2]?get(n[1][0],n[1][1]):E(V);
if(k==='m')return E('#NAME?');
if(k==='n'){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return e(x)?x:x===0?0:-x}
if(k==='p'){const x=N(ev(n[1]));return e(x)?x:x/100}
if(k==='f'){const p=F[n[1]];return p?p(n[2]):E('#NAME?')}
const a=ev(n[2]),b=ev(n[3]),o=n[1];
if(o==='&'){const s=T(a);if(e(s))return s;const t=T(b);return e(t)?t:s+t}
if('<=>'.includes(o[0])){if(e(a))return a;if(e(b))return b;const q=Q(a,b);return o==='='?q===0:o==='<>'?q!==0:o==='<'?q<0:o==='>'?q>0:o==='<='?q<=0:q>=0}
const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;
if(o==='/')return y===0?E(D):Y(x/y);
if(o==='^'){if(x===0&&y===0)return E(Z);if(x===0&&y<0)return E(D);return Y(Math.pow(x,y))}
return Y(o==='+'?x+y:o==='-'?x-y:x*y)}
const F={
SUM:a=>G(a,x=>Y(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>G(a,x=>x.length?Y(x.reduce((s,v)=>s+v,0)/x.length):E(D)),
MIN:a=>G(a,x=>x.reduce((m,v)=>v<m?v:m,x[0]??0)),
MAX:a=>G(a,x=>x.reduce((m,v)=>v>m?v:m,x[0]??0)),
COUNT:a=>{let n=0;for(const x of a){const q=J(x);if(q){for(const v of all(q))n+=typeof v==='number'}else{const v=ev(x);n+=typeof v==='number'||typeof v==='boolean'||typeof v==='string'&&!e(N(v))}}return n},
IF:a=>{if(ck(a,2,3))return E(V);const c=B(ev(a[0]));if(e(c))return c;if(c)return ev(a[1]);return a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(ck(a,3,4))return E(V);const z=lv(a);if(e(z))return z;const[v,q]=z,c=W(N(ev(a[2]))),p=a.length===4?B(ev(a[3])):true;if(e(c))return c;if(e(p))return p;if(c<1)return E(V);if(c>q[2]-q[0]+1)return E('#REF!');const k=L(v,all([q[0],q[1],q[0],q[3]]),+p);if(k<0)return E(A);return get(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(ck(a,2,3))return E(V);const q=J(a[0]);if(!q)return E(V);let r=W(N(ev(a[1])));if(e(r))return r;let c=1;if(a.length===3){c=W(N(ev(a[2])));if(e(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return E(V);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return E('#REF!');return get(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(ck(a,2,3))return E(V);const z=lv(a);if(e(z))return z;const[v,q]=z;let t=1;if(a.length===3){t=W(N(ev(a[2])));if(e(t))return t;t=Math.sign(t)}if(q[1]!==q[3]&&q[0]!==q[2])return E(A);const k=L(v,all(q),t);return k<0?E(A):k+1},
CONCAT:a=>{let s='';for(const x of a){const q=J(x);for(const v of q?all(q):[ev(x)]){const t=T(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(ck(a,1,1))return E(V);const t=T(ev(a[0]));return e(t)?t:t.length},
DATE:a=>{if(ck(a,3,3))return E(V);const[y,m,d]=a.map(x=>W(N(ev(x))));for(const v of[y,m,d])if(e(v))return v;if(y<1900||y>9999)return E(Z);const mo=y*12+m-1,yy=fl(mo/12),s=sd(yy,mo-yy*12+1,1)+d-1;if(!(s>=61&&s<=2958465))return E(Z);return s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function side(a,l){if(ck(a,1,2))return E(V);const t=T(ev(a[0]));if(e(t))return t;const n=a.length===2?W(N(ev(a[1]))):1;if(e(n))return n;if(n<0)return E(V);return l?t.slice(0,n):n===0?'':t.slice(-n)}
function part(a,k){if(ck(a,1,1))return E(V);let n=N(ev(a[0]));if(e(n))return n;if((n=fl(n))<61||n>2958465)return E(Z);return cv(n)[k]}
const fmt=v=>e(v)?v.e:typeof v==='string'?JSON.stringify(v):typeof v==='boolean'?(v?'TRUE':'FALSE'):''+(v||0);
return fr.map(z=>z[0]+'\t'+fmt(get(z[1],z[2]))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
