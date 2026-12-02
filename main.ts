import*as F from'node:fs'
var P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output',M=Math,A=Array.isArray,f=isFinite,E=c=>({e:c}),[EV,EN,EA,ER,ED,EM,EC]=['#VALUE!','#NUM!','#N/A','#REF!','#DIV/0!','#NAME?','#CIRC!'].map(E),Q=-2209161600000,C=s=>s.charCodeAt(0)%32,T=v=>v==null?'z':(typeof v)[0],K=v=>{if(T(v)=='o')H(v);return v},R=o=>o=='&'?2:o=='+'||o=='-'?3:o=='*'||o=='/'?4:o=='^'?5:'=<>'.includes(o[0])?1:0,H=e=>{throw e},ZB={n:0,s:'',b:false,z:false}
var N=v=>{var t=T(v);if(t=='o')H(v);if(t=='n')return v;if(t=='b')return v?1:0;if(t=='z')return 0;var m=/^([+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?)\s*(%)?$/.exec(v.trim());if(!m)H(EV);return m[5]?+m[1]/100:+m[1]}
var X=v=>{var t=T(v);if(t=='o')H(v);if(t=='s')return v;if(t=='z')return'';if(t=='b')return v?'TRUE':'FALSE';return String(Number(v.toPrecision(15)))}
var B=v=>{var t=T(v);if(t=='o')H(v);if(t=='b')return v;if(t=='n')return v!=0;if(t=='z')return false;var u=v.toLowerCase();return u=='true'?true:u=='false'?false:H(EV)}
var J=v=>M.trunc(N(v))
var Y={SUM:99,AVERAGE:99,MIN:99,MAX:99,COUNT:99,CONCAT:99,IF:203,VLOOKUP:304,INDEX:203,MATCH:203,LEFT:102,RIGHT:102,LEN:101,DATE:303,YEAR:101,MONTH:101,DAY:101}
var ps=s=>{var t=(s.match(/"[^"]*"|\d+(\.\d+)?|\$?[A-Za-z]+(\$?\d+)?|<=|>=|<>|\S/g)||[]).map(w=>{var c=w[0];return c=='"'?['s',w.slice(1,-1)]:/\d/.test(c)?['n',+w]:/[\w$]/.test(c)?['w',w]:['o',w]}).concat([['e']]),p=0,nx=()=>t[p++],op=v=>t[p][0]=='o'&&t[p][1]==v
var x=mn=>{var cnt=0;while(op('-')||op('+')){if(t[p][1]=='-')cnt++;nx()}var a=nx(),e
if(a[0]=='n'||a[0]=='s')e=a
else if(a[0]=='o'&&a[1]=='('){e=x(1);nx()}
else if(a[0]=='w'){var w=a[1].toUpperCase();if(op('(')){nx();var g=[];if(!op(')')){g.push(x(1));while(op(',')){nx();g.push(x(1))}}nx();e=['c',w,g]}else{var m=/^\$?([A-Z])\$?([1-9]\d{0,2})$/.exec(a[1]);if(m){var r=[C(m[1]),+m[2]];if(op(':')){nx();var m2=/^\$?([A-Z])\$?([1-9]\d{0,2})$/.exec(nx()[1]),q=[C(m2[1]),+m2[2]];var[a,b]=r,[c,d]=q;e=['g',M.min(a,c),M.min(b,d),M.max(a,c),M.max(b,d)]}else e=['r',r[0],r[1]]}else e=w=='TRUE'?['b',true]:w=='FALSE'?['b',false]:['x']}}
else e=['x']
if(cnt)e=cnt%2?['-',e]:['u',e]
while(op('%')){nx();e=['%',e]}
while(t[p][0]=='o'&&R(t[p][1])>=mn){var o=nx()[1];e=['o',o,e,x(R(o)+1)]}
return e}
return x(1)}
var sv=tx=>{var cs={},fs=[]
for(var ln of tx.split('\n')){var[rf,ct]=ln.split('\t'),m=/^([A-Za-z])(\d+)$/.exec(rf);if(!m)continue;var c=C(m[1]),r=+m[2],k=c+','+r
if(ct[0]=='='){cs[k]=ps(ct.slice(1));fs.push([rf,k,c,r])}else cs[k]=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:+ct==ct&&ct!=''?+ct:ct}
var W=(n,st)=>{if(n[0]=='r'){var k=n[1]+','+n[2];if(A(cs[k]))st.push(k)}else if(n[0]=='g'){for(var q of fs)if(q[2]>=n[1]&&q[2]<=n[3]&&q[3]>=n[2]&&q[3]<=n[4])st.push(q[1])}else(n[0]=='c'?n[2]:n[0]=='o'?[n[2],n[3]]:A(n[1])?[n[1]]:[]).forEach(a=>W(a,st))}
for(var q of fs){var sn={},st=[q[1]];while(st.length){var cu=st.pop();if(sn[cu])continue;sn[cu]=1;var tmp=[];W(cs[cu],tmp);for(var s of tmp)if(s==q[1]){cs[q[1]].c=1;st.length=0;break}else st.push(s)}}
var V=(c,r)=>{var cl=cs[c+','+r];if(cl==null)return null;if(!A(cl))return cl;if(cl.c)return EC;if('v' in cl)return cl.v;try{return cl.v=e(cl)}catch(e){return cl.v=e&&e.e?e:EV}}
var G=n=>n[0]=='r'||n[0]=='g',D=n=>n[0]=='r'?[1,1]:[n[3]-n[1]+1,n[4]-n[2]+1]
var S=n=>{if(n[0]=='r')return[V(n[1],n[2])];var o=[];for(var r=n[2];r<=n[4];r++)for(var c=n[1];c<=n[3];c++)o.push(V(c,r));return o}
var U=(a,b)=>{if(a==null)a=ZB[T(b)];if(b==null)b=ZB[T(a)];var ta=T(a),ra='nsb'.indexOf(ta),rb='nsb'.indexOf(T(b));if(ra!=rb)return ra<rb?-1:1;if(ta=='n')return a<b?-1:a>b?1:0;if(ta=='s'){var x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}return(a?1:0)-(b?1:0)}
var L=(v,ls,tp)=>{var f=-1,tv=T(v);for(var[i,c]of ls.entries()){if(c==null||T(c)!=tv)continue;var cm=U(c,v);if(tp==0){if(cm==0)return i}else if(cm*tp<=0)f=i;else break}return f}
var Z=(g,fr,fv)=>{for(var a of g){if(G(a)){for(var v of S(a))fr(v)}else try{fv(e(a))}catch(e){fv(e&&e.e?e:EV)}}}
var e=n=>{var k=n[0];if('nsb'.includes(k))return n[1];if(k=='x')return EM;if(k=='r')return V(n[1],n[2]);if(k=='g')return EV
if(k=='-'||k=='u')return k=='-'?-N(e(n[1])):N(e(n[1]));if(k=='+')return e(n[1])
if(k=='%')return N(e(n[1]))/100
if(k=='o'){var op=n[1],a=K(e(n[2])),b=K(e(n[3]))
if(op=='&')return X(a)+X(b)
if(R(op)==1){var c=U(a,b);return{'=':c==0,'<>':c!=0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[op]}
var x=N(a),y=N(b),r
if(op=='/'){if(y==0)H(ED);r=x/y}else if(op=='^'){if(x==0&&y==0)H(EN);if(x==0&&y<0)H(ED);r=x**y}else r={'+':x+y,'-':x-y,'*':x*y}[op]
if(!f(r))H(EN);return r}
var nm=n[1],g=n[2],gl=g.length,gv=i=>e(g[i]),z=Y[nm];if(!z)return EM;if(gl<(z/100|0)||gl>z%100)H(EV)
if('SUM AVERAGE MIN MAX'.includes(nm)){var ns=[];Z(g,v=>{if(T(K(v))=='n')ns.push(v)},v=>{K(v);ns.push(N(v))})
var s=ns.reduce((a,b)=>a+b,0)
if(nm=='SUM'){if(!f(s))H(EN);return s}
if(nm=='AVERAGE'){if(!ns.length)H(ED);var r=s/ns.length;if(!f(r))H(EN);return r}
if(!ns.length)return 0;return nm=='MIN'?M.min(...ns):M.max(...ns)}
if(nm=='COUNT'){var c=0;Z(g,v=>{if(T(v)=='n')c++},v=>{if(v!=null)try{N(v);c++}catch{}});return c}
if(nm=='CONCAT'){var o='',q=v=>o+=X(K(v));Z(g,q,q);return o}
if(nm=='IF')return B(gv(0))?gv(1):gl==3?gv(2):false
if(nm=='VLOOKUP'||nm=='MATCH'){var vv=K(gv(0));if(vv==null)H(EA);if(!G(g[1]))H(EV)
if(nm=='MATCH'){var tp=gl==3?M.sign(J(gv(2))):1,[w,h]=D(g[1]);if(w>1&&h>1)H(EA);var po=L(vv,S(g[1]),tp);if(po<0)H(EA);return po+1}
var col=J(gv(2)),ap=gl==4?(B(gv(3))?1:0):1,[w,h]=D(g[1]);if(col<1)H(EV);if(col>w)H(ER);var av=S(g[1]),fc=av.filter((_,i)=>i%w==0);var po=L(vv,fc,ap);if(po<0)H(EA);return av[po*w+col-1]}
if(nm=='INDEX'){if(!G(g[0]))H(EV);var[w,h]=D(g[0]),row=J(gv(1)),col=1
if(gl==3)col=J(gv(2));else if(h==1&&w>1){col=row;row=1}
if(row<1||col<1)H(EV);if(row>h||col>w)H(ER);return S(g[0])[(row-1)*w+col-1]}
if('LEFT RIGHT LEN'.includes(nm)){var t=X(gv(0));if(nm=='LEN')return t.length;var cn=gl==2?J(gv(1)):1;if(cn<0)H(EV);return nm=='LEFT'?t.slice(0,cn):cn==0?'':t.slice(-cn)}
if(nm=='DATE'){var[y,mo,d]=g.map(a=>J(e(a)));if(!(y>=1900&&y<=9999)||!f(mo)||!f(d))H(EN)
var sr=(Date.UTC(y,mo-1,d)-Q)/864e5;if(!(sr>=61&&sr<=2958465))H(EN);return sr}
var s=M.floor(N(gv(0)));if(s<61||s>2958465)H(EN);var dt=new Date(Q+s*864e5);return nm=='YEAR'?dt.getUTCFullYear():nm=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}
var fm=v=>v==null?'0':T(v)=='n'?String(v):T(v)=='s'?'"'+v+'"':T(v)=='b'?(v?'TRUE':'FALSE'):v.e
return fs.map(q=>q[0]+'\t'+fm(V(q[2],q[3]))+'\n').join('')}
for(var id of F.readdirSync(I).sort()){var tx=F.readFileSync(I+'/'+id+'/workbook.txt')+'';F.mkdirSync(O+'/'+id,{recursive:true});var out;try{out=sv(tx)}catch{out=tx.split('\n').filter(l=>l.includes('\t=')).map(l=>l.slice(0,l.indexOf('\t'))+'\t0\n').join('')}F.writeFileSync(O+'/'+id+'/values.txt',out)}
