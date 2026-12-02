import{mkdirSync as A,readdirSync as B,readFileSync as C,writeFileSync as D}from"node:fs";const I=process.env.MAKEFUN_INPUT_DIR??"/input",O=process.env.MAKEFUN_OUTPUT_DIR??"/output";const a="#DIV/0!",b="#VALUE!",c="#REF!",d="#NAME?",e="#N/A",f="#NUM!";const h=x=>({e:x}),i=v=>v?.e;
const j=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;const k=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i;const l=s=>[s.charCodeAt(0)-64,+s.slice(1)];const m=x=>isFinite(x)?x:h(f);const n=v=>i(v)?v:Math.trunc(v);const o=[["=","<>","<",">","<=",">="],["&"],["+","-"],["*","/"],["^"]];
function p(s){const t=[];let u;for(j.lastIndex=0;j.lastIndex<s.length&&(u=j.exec(s));)t.push(u);let v=0;
const w=x=>t[v]?.[5]===x;
const x=L=>{let q=L<5?x(L+1):Q();while(L<5&&t[v]&&o[L].includes(t[v][5]))q=["b",t[v++][5],q,x(L+1)];return q};
const y=()=>{const K=t[v++];if(K[1])return["l",+K[1]];if(K[2])return["l",K[2].slice(1,-1).replaceAll('""','"')];if(K[3]){const s=K[3].replaceAll("$","").split(":").map(l);if(s[1])return["g",Math.min(s[0][0],s[1][0]),Math.min(s[0][1],s[1][1]),Math.max(s[0][0],s[1][0]),Math.max(s[0][1],s[1][1])];return["r",s[0][0],s[0][1]]}if(K[4]){const r=K[4].toUpperCase();if(w("(")){v++;const q=[];if(!w(")")){q.push(x(0));while(w(",")){v++;q.push(x(0))}}v++;return["f",r,q]}if(r==="TRUE")return["l",!0];if(r==="FALSE")return["l",!1];return["n",r]}const q=x(0);v++;return q};
const z=()=>w("-")||w("+")?["u",t[v++][5],z()]:y();
const Q=()=>{let q=z();while(w("%")){v++;q=["p",q]}return q};
return x(0)}
const T=-2209161600000;
const TN=v=>{if(typeof v=="number")return v;if(v===null)return 0;if(i(v))return v;if(typeof v=="boolean")return v?1:0;const r=k.exec(v);return r?+r[1]/(r[2]?100:1):h(b)};
const TT=v=>{if(typeof v=="string")return v;if(v===null)return"";if(i(v))return v;if(typeof v=="boolean")return v?"TRUE":"FALSE";return""+(+v.toPrecision(15))};
const TB=v=>{if(typeof v=="boolean")return v;if(i(v))return v;if(v===null)return!1;if(typeof v=="number")return v!==0;const r=v.toUpperCase();return r==="TRUE"||r!=="FALSE"&&h(b)};
const RK=v=>typeof v=="number"?0:typeof v=="string"?1:2;
const OR=(x,y)=>{const z=(p,q)=>p===null?(typeof q=="number"?0:typeof q=="string"?"":!1):p;x=z(x,y);y=z(y,x);const u=RK(x),v=RK(y);if(u!==v)return u<v?-1:1;if(u===1){const s=x.toLowerCase(),t=y.toLowerCase();return s<t?-1:s>t?1:0}return x<y?-1:x>y?1:0};
const ST=(x,y)=>x!==null&&y!==null&&!i(x)&&!i(y)&&RK(x)===RK(y);
const LK=(v,l,t)=>{let F=-1;for(let n=0;n<l.length;n++){const x=l[n];if(!ST(x,v))continue;const o=OR(x,v);if(t===0){if(o===0)return n}else if(t===1?o<=0:o>=0)F=n;else break}return F};
function WB(s){const M=new Map,Q=[];
for(const e of s.split("\n")){if(!e)continue;const[o,u]=e.split("\t"),[c,r]=l(o),x={};
if(u[0]==="="){x.ast=p(u.slice(1));x.f=1;Q.push(o)}else x.v=u[0]==="'"?u.slice(1):u==="TRUE"?true:u==="FALSE"?false:/^-?\d+(\.\d+)?$/.test(u)?+u:u;
x.c=c;x.r=r;M.set(r*32+c,x)}
const F=[...M.values()].filter(x=>x.f),P=new Map;
const W=(t,s,g)=>{if(t[0]==="r")return s.push(t);if(t[0]==="g")return g.push(t);if(t[0]==="f"){for(const a of t[2])W(a,s,g);return}for(let i=1;i<t.length;i++){const x=t[i];if(Array.isArray(x))W(x,s,g)}};
for(const f of F){const s=[],g=[];W(f.ast,s,g);const o=new Set;
for(const q of s){const x=M.get(q[2]*32+q[1]);if(x&&x.f)o.add(x)}
for(const q of g)for(const x of F)if(x.c>=q[1]&&x.c<=q[3]&&x.r>=q[2]&&x.r<=q[4])o.add(x);
P.set(f,[...o])}
const S=new Set;
for(const f of F){const q=new Set,st=[...P.get(f)];while(st.length){const x=st.pop();
if(x===f){S.add(f);break}if(q.has(x))continue;q.add(x);for(const y of P.get(x))st.push(y)}}
const G=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(S.has(x))return h("#CIRC!");if(x.v===void 0){const v=Z(x.ast);x.v=v===null?0:v}return x.v};
const R=t=>t[0]==="g"?t.slice(1):t[0]==="r"?[t[1],t[2],t[1],t[2]]:null;
const L=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(G(c,r));return o};
const N=a=>{const o=[];for(const n of a){const q=R(n);
if(q!==null){for(const v of L(q)){if(i(v))return v;if(typeof v=="number")o.push(v)}}else{const v=TN(Z(n));if(i(v))return v;o.push(v)}}return o};
const K=(a,x,y)=>a.length>=x&&a.length<=y;
const U=a=>{let s=0;for(const x of a)s+=x;return s};
const V=(a,j)=>n(TN(Z(a[j])));
const E=(a,q)=>{if(!K(a,1,2))return h(b);const t=TT(Z(a[0]));if(i(t))return t;const x=a.length===2?V(a,1):1;if(i(x))return x;if(x<0)return h(b);return q?t.slice(0,x):x===0?"":t.slice(-x)};
const Y=(a,k)=>{if(!K(a,1,1))return h(b);let v=TN(Z(a[0]));if(i(v))return v;v=Math.floor(v);if(v<61||v>2958465)return h(f);const d=new Date(T+v*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const mm=(a,q)=>{const x=N(a);if(i(x))return x;let y=x.length?x[0]:0;for(const z of x)if(q(z,y))y=z;return y};
const J={SUM:t=>{const x=N(t);return i(x)?x:m(U(x))},AVERAGE:t=>{const x=N(t);if(i(x))return x;if(!x.length)return h(a);return m(U(x)/x.length)},MIN:t=>mm(t,(x,y)=>x<y),MAX:t=>mm(t,(x,y)=>x>y),COUNT:t=>{let n=0;for(const q of t){const r=R(q);if(r!==null){for(const w of L(r))if(typeof w=="number")n++;continue}const v=Z(q);if(typeof v=="number")n++;else if(typeof v=="boolean"||(typeof v=="string"&&!i(TN(v))))n++}return n},IF:t=>{if(!K(t,2,3))return h(b);const c=TB(Z(t[0]));if(i(c))return c;return c?Z(t[1]):t.length===3?Z(t[2]):false},VLOOKUP:t=>{if(!K(t,3,4))return h(b);const v=Z(t[0]);if(i(v))return v;if(v===null)return h(e);const q=R(t[1]);if(q===null)return h(b);const w=V(t,2);if(i(w))return w;const ap=t.length===4?TB(Z(t[3])):true;if(i(ap))return ap;if(w<1)return h(b);if(w>q[2]-q[0]+1)return h(c);const k=LK(v,L([q[0],q[1],q[0],q[3]]),ap?1:0);if(k<0)return h(e);return G(q[0]+w-1,q[1]+k)},INDEX:t=>{if(!K(t,2,3))return h(b);const q=R(t[0]);if(q===null)return h(b);let r=V(t,1);if(i(r))return r;let s=1;if(t.length===3){s=V(t,2);if(i(s))return s}else if(q[1]===q[3]&&q[2]>q[0]){s=r;r=1}if(r<1||s<1)return h(b);if(r>q[3]-q[1]+1||s>q[2]-q[0]+1)return h(c);return G(q[0]+s-1,q[1]+r-1)},MATCH:t=>{if(!K(t,2,3))return h(b);const v=Z(t[0]);if(i(v))return v;if(v===null)return h(e);const q=R(t[1]);if(q===null)return h(b);let y=1;if(t.length===3){y=V(t,2);if(i(y))return y;y=Math.sign(y)}if(q[1]!==q[3]&&q[0]!==q[2])return h(e);const k=LK(v,L(q),y);return k<0?h(e):k+1},CONCAT:t=>{let s="";for(const n of t){const q=R(n);for(const v of q!==null?L(q):[Z(n)]){const x=TT(v);if(i(x))return x;s+=x}}return s},LEFT:t=>E(t,1),RIGHT:t=>E(t,0),LEN:t=>{if(!K(t,1,1))return h(b);const x=TT(Z(t[0]));return i(x)?x:x.length},DATE:t=>{if(!K(t,3,3))return h(b);const p=[];for(const q of t){const x=n(TN(Z(q)));if(i(x))return x;p.push(x)}const[y,mo,da]=p;if(y<1900||y>9999)return h(f);const u=12*y+(mo-1),s=Math.floor(u/12);const v=((A,B,C)=>Math.round((Date.UTC(A,B-1,C)-T)/864e5))(s,u-12*s+1,1)+(da-1);return v<61||v>2958465?h(f):v},YEAR:t=>Y(t,0),MONTH:t=>Y(t,1),DAY:t=>Y(t,2)};
function H(op,L,R){if(op==="&"){const s=TT(L);if(i(s))return s;const t=TT(R);return i(t)?t:s+t}if("<=>".includes(op[0])){if(i(L))return L;if(i(R))return R;const o=OR(L,R);return{"=":o===0,"<>":o!==0,"<":o<0,">":o>0,"<=":o<=0,">=":o>=0}[op]}const x=TN(L);if(i(x))return x;const y=TN(R);if(i(y))return y;if(op==="+")return m(x+y);if(op==="-")return m(x-y);if(op==="*")return m(x*y);if(op==="/")return y===0?h(a):m(x/y);if(x===0&&y===0)return h(f);if(x===0&&y<0)return h(a);const p=x**y;return p!==p?h(f):m(p)}
function Z(n){switch(n[0]){case"l":return n[1];case"r":return G(n[1],n[2]);case"g":return h(b);case"n":return h(d);case"u":{if(n[1]==="+")return Z(n[2]);const x=TN(Z(n[2]));return i(x)?x:-x||0}case"p":{const x=TN(Z(n[1]));return i(x)?x:x/100}case"f":{const f=J[n[1]];return f===void 0?h(d):f(n[2])}case"b":return H(n[1],Z(n[2]),Z(n[3]))}}
return Q.map(ref=>{const[c,r]=l(ref);return ref+"\t"+(e=>i(e)?e.e:typeof e=="boolean"?(e?"TRUE":"FALSE"):typeof e=="string"?JSON.stringify(e):e===null?"0":String(e||0))(G(c,r))+"\n"}).join("");
}
for(const id of B(I).sort()){A(O+"/"+id,{recursive:true});D(O+"/"+id+"/values.txt",WB(C(I+"/"+id+"/workbook.txt","utf8")))}
