import{readFileSync as a,readdirSync as b,writeFileSync as c,mkdirSync as d}from"node:fs";
const I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output",P=Date.UTC(1899,11,30),E=e=>{throw e},v="#VALUE!",D="#DIV/0!",U="#NUM!",A="#N/A",R="#REF!",J="#CIRC!",M="#NAME?";
let m,u;
const N=x=>typeof x=="number"?x:x==null?0:typeof x=="boolean"?+x:(m=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%)?\s*$/i.exec(x))?m[2]?+m[1]/100:+m[1]:E(v);
const X=x=>typeof x=="string"?x:x==null?"":typeof x=="boolean"?x?"TRUE":"FALSE":x===0?"0":String(Number(x.toPrecision(15)));
const B=x=>typeof x=="boolean"?x:x==null?false:typeof x=="number"?x!==0:((u=x.toUpperCase())=="TRUE"?true:u=="FALSE"?false:E(v));
const Z=x=>Math.trunc(N(x)),H=x=>Number.isFinite(x)?x:E(U);
const F=x=>x==null?"0":typeof x=="number"?String(x):typeof x=="boolean"?x?"TRUE":"FALSE":JSON.stringify(x);
const K=(x,y)=>y*32+x;
const C=s=>s[0]=="'"?s.slice(1):s=="TRUE"?true:s=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const Y=x=>typeof x=="number"?0:typeof x=="string"?1:2;
function Q(a,b){
const g=x=>x==null?9:Y(x);
let x=g(a),y=g(b);
if(x==9){x=y;a=[0,"",false][y];}
if(y==9){y=x;b=[0,"",false][x];}
if(x!=y)return x<y?-1:1;
if(x==1){a=a.toLowerCase();b=b.toLowerCase();}
return a<b?-1:a>b?1:0;
}
function W(t){
const L=new Map(),f=[],S=new Set();
for(const n of t.split("\n")){
if(!n)continue;
const i=n.indexOf("\t"),r=n.slice(0,i),s=n.slice(i+1),x=r.charCodeAt(0)-64,y=+r.slice(1),k=K(x,y);
if(s[0]=="="){f.push([k,r,s.slice(1)]);L.set(k,{g:1});}
else L.set(k,{v:C(s)});
}
function V(x,y){
const k=K(x,y),q=L.get(k);
if(!q)return null;
if(!q.g)return q.v;
if(S.has(k))E(J);
if(q.v!==undefined)return q.v;
S.add(k);
try{q.v=q.t();}finally{S.delete(k);}
return q.v;
}
function G(x,y){try{return V(x,y)}catch(e){return null}}
function it(q,fn){for(let y=q.r;y<=q.s;y++)for(let x=q.p;x<=q.e;x++)fn(x,y);}
function ns(a){
const o=[];
for(const t of a){
if(t.q)it(t.q,(x,y)=>{const v=V(x,y);if(Y(v)===0)o.push(v);});
else o.push(N(t()));
}
return o;
}
function lk(v,l,t){
let f=-1;
for(let k=0;k<l.length;k++){
const x=l[k];
if(x==null)continue;
if(Y(x)!==Y(v))continue;
const o=Q(x,v);
if(t===0){if(o===0)return k;}
else if(t===1?o<=0:o>=0)f=k;
else break;
}
return f;
}
function si(a,l){
if(a.length<1||a.length>2)E(v);
const t=X(a[0]()),n=a.length===2?Z(a[1]()):1;
if(n<0)E(v);
return l?t.slice(0,n):n===0?"":t.slice(-n);
}
function pt(a,k){
if(a.length!==1)E(v);
let n=Math.floor(N(a[0]()));
if(n<61||n>2958465)E(U);
const g=new Date(n*864e5+P);
return[g.getUTCFullYear(),g.getUTCMonth()+1,g.getUTCDate()][k];
}
function mm(a,gt){
const x=ns(a);
let y=x.length?x[0]:0;
for(const z of x)if(gt?z>y:z<y)y=z;
return y;
}
const Hh={
SUM:a=>{let s=0;for(const x of ns(a))s+=x;return H(s)},
AVERAGE:a=>{const x=ns(a);if(!x.length)E(D);let s=0;for(const y of x)s+=y;return H(s/x.length)},
MIN:a=>mm(a,0),
MAX:a=>mm(a,1),
COUNT:a=>{
let n=0;
for(const x of a){
if(x.q)it(x.q,(x,y)=>{if(Y(G(x,y))===0)n++;});
else{let v;try{v=x()}catch(e){continue}if(v!=null&&Y(v)!==1)n++;else if(Y(v)===1){try{N(v);n++}catch(e){}}}
}
return n;
},
IF:a=>{
if(a.length<2||a.length>3)E(v);
if(B(a[0]()))return a[1]();
return a.length===3?a[2]():false;
},
VLOOKUP:a=>{
if(a.length<3||a.length>4)E(v);
const x=a[0]();
if(x==null)E(A);
const q=a[1].q;
if(!q)E(v);
const s=Z(a[2]()),p=a.length===4?B(a[3]()):true;
if(s<1)E(v);
if(s>q.e-q.p+1)E(R);
const k=[];
for(let y=q.r;y<=q.s;y++)k.push(G(q.p,y));
const j=lk(x,k,p?1:0);
if(j<0)E(A);
return V(q.p+s-1,q.r+j);
},
INDEX:a=>{
if(a.length<2||a.length>3)E(v);
const q=a[0].q;
if(!q)E(v);
let r=Z(a[1]()),s=1;
if(a.length===3)s=Z(a[2]());
else if(q.r===q.s&&q.e>q.p){s=r;r=1;}
if(r<1||s<1)E(v);
if(r>q.s-q.r+1||s>q.e-q.p+1)E(R);
return V(q.p+s-1,q.r+r-1);
},
MATCH:a=>{
if(a.length<2||a.length>3)E(v);
const x=a[0]();
if(x==null)E(A);
const q=a[1].q;
if(!q)E(v);
let t=1;
if(a.length===3)t=Math.sign(Z(a[2]()));
if(q.r!==q.s&&q.p!==q.e)E(A);
const l=[];
it(q,(x,y)=>l.push(G(x,y)));
const k=lk(x,l,t);
return k<0?E(A):k+1;
},
CONCAT:a=>{
let s="";
for(const x of a){
if(x.q)it(x.q,(x,y)=>{s+=X(V(x,y));});
else s+=X(x());
}
return s;
},
LEFT:a=>si(a,1),
RIGHT:a=>si(a,0),
LEN:a=>{
if(a.length!==1)E(v);
return X(a[0]()).length;
},
DATE:a=>{
if(a.length!==3)E(v);
const y=Z(a[0]()),o=Z(a[1]()),d=Z(a[2]());
if(y<1900||y>9999)E(U);
const s=(Date.UTC(y,o-1,d)-P)/864e5;
if(s<61||s>2958465)E(U);
return s;
},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
const TR=/\d+(?:\.\d+)?|"(?:[^"]|"")*"|[A-Z]\d+|[A-Za-z]+|<>|<=|>=|[-+*/^&=<>%(),:]/g;
const PR={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
function ps(s){
const T=s.replaceAll("$","").match(TR)||[];
let p=0;
function pr(){
const t=T[p++];
if(t===undefined)E(v);
if(t[0]==='"')return ()=>t.slice(1,-1).replaceAll('""','"');
if(t[0]>="0"&&t[0]<="9")return ()=>+t;
if(/\d/.test(t)){
const x=t.charCodeAt(0)-64,y=+t.slice(1);
if(T[p]===":"){
p++;
const o=T[p++],z=o.charCodeAt(0)-64,w=+o.slice(1);
const a=Math.min(x,z),b=Math.max(x,z),c=Math.min(y,w),e=Math.max(y,w);
const q={p:a,r:c,e:b,s:e},g=()=>E(v);
g.q=q;
return g;
}
const g=()=>V(x,y);
g.q={p:x,r:y,e:x,s:y};
return g;
}
if(t==="("){
const e=ex(1);
if(T[p++]!==")")E(v);
return e;
}
const w=t.toUpperCase();
if(T[p]==="("){
p++;
const a=[];
if(T[p]!==")"){
a.push(ex(1));
while(T[p]===","){p++;a.push(ex(1));}
}
if(T[p++]!==")")E(v);
return ()=>{const g=Hh[w];if(!g)E(M);return g(a);};
}
if(w==="TRUE")return ()=>true;
if(w==="FALSE")return ()=>false;
return ()=>E(M);
}
function up(){
let n=0;
while(T[p]==="-"||T[p]==="+")n+=T[p++]==="-"?1:0;
let a=pr();
while(T[p]==="%"){p++;const b=a;a=()=>N(b())/100;}
if(n%2)return ()=>{const x=N(a());return x===0?0:-x;};
return a;
}
function op(o,a,b){
if(o==="+")return ()=>H(N(a())+N(b()));
if(o==="-")return ()=>H(N(a())-N(b()));
if(o==="*")return ()=>H(N(a())*N(b()));
if(o==="/")return ()=>{const x=N(a()),y=N(b());return y===0?E(D):H(x/y);};
if(o==="^")return ()=>{const x=N(a()),y=N(b());if(x===0&&y===0)E(U);if(x===0&&y<0)E(D);const z=Math.pow(x,y);return Number.isNaN(z)?E(U):H(z);};
if(o==="&")return ()=>X(a())+X(b());
return ()=>{const x=a(),y=b(),n=Q(x,y);return o==="="?n===0:o==="<>"?n!==0:o==="<"?n<0:o===">"?n>0:o==="<="?n<=0:n>=0;};
}
function ex(m){
let a=up();
for(;;){
const o=T[p],q=PR[o];
if(q===undefined||q<m)break;
p++;
const b=ex(q+1);
a=op(o,a,b);
}
return a;
}
return ex(1);
}
for(const[k,r,s]of f){
const t=ps(s);
L.get(k).t=t;
}
const o=[];
for(const[k,r,s]of f){
let v;
try{v=L.get(k).t();}catch(e){v=e;}
o.push(r+"\t"+(typeof v==="string"&&v[0]==="#"?v:F(v)));
}
return o.join("\n")+"\n";
}
for(const e of b(I)){
const w=a(I+"/"+e+"/workbook.txt","utf8");
d(O+"/"+e,{recursive:true});
c(O+"/"+e+"/values.txt",W(w));
}
