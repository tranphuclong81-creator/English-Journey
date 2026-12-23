/* ================= Trang không được dùng micro: em thu bằng máy ghi âm của điện thoại rồi đưa tệp vào, máy tự chia thành từng câu ================= */
/* x: tiếng một kênh, sr: số mẫu một giây, D: câu mẫu dài mấy giây (theo thứ tự). Trả về [[bắt đầu, kết thúc], …] tính bằng giây, hoặc {bad, n} */
function cutTape(x,sr,D){const F1=.02,w=Math.round(sr*F1),m=Math.floor(x.length/w),e=new Float32Array(m),k=Math.exp(-2*Math.PI*110/sr);let lp=0,N=D.length;for(let i=0;i<m;i++){let s=0;for(let j=0;j<w;j++){const v=x[i*w+j];lp=v+(lp-v)*k;const h=v-lp;s+=h*h}e[i]=Math.sqrt(s/w)}
  const so=Float32Array.from(e).sort(),ns=so[Math.floor(m*.1)]||0,pk=so[Math.floor(m*.97)]||0;if(pk<.004)return{bad:'quiet',n:0};const th=Math.max(ns*2.6,pk*.055,.0016);
  /* những đoạn có tiếng nói; hở chưa tới 0,2 giây thì coi như liền */
  const S=[];for(let i=0;i<m;i++){if(e[i]<=th)continue;const l=S[S.length-1];if(l&&(i-l[1])*F1<.2)l[1]=i+1;else S.push([i,i+1])}const I=S.filter(([a,b])=>{let v=0;for(let i=a;i<b;i++)if(e[i]>th)v++;return v*F1>.1}).map(([a,b])=>[a*F1,b*F1]);const M=I.length;if(M<N)return{bad:'few',n:M};
  const sum=D.reduce((a,b)=>a+b,0);let r=I.reduce((a,q)=>a+q[1]-q[0],0)/sum,best=null;
  for(let it=0;it<4;it++){/* quy hoạch động: n câu đầu dùng j đoạn đầu; được phép bỏ một đoạn (ho, đọc thử), nhưng phải trả giá */
    const f=[],fr=[];for(let n=0;n<=N;n++){f.push(new Float64Array(M+1).fill(1e9));fr.push(new Int32Array(M+1).fill(-2))}f[0][0]=0;
    for(let n=0;n<=N;n++)for(let j=0;j<=M;j++){const c=f[n][j];if(c>=1e9)continue;if(j<M){const q=c+.9+Math.min(2.2,(I[j][1]-I[j][0])*1.6);if(q<f[n][j+1]){f[n][j+1]=q;fr[n][j+1]=-1}}
      if(n<N&&j<M){const gp=j&&n?I[j][0]-I[j-1][1]:9;let pen=0;for(let b=j;b<M;b++){if(b>j){const g=I[b][0]-I[b-1][1];pen+=g*g*1.7;if(g>4)break}const L=I[b][1]-I[j][0],q=Math.log(L/(D[n]*r));if(L>D[n]*r*4+2)break;const v=c+pen+q*q*2.4-Math.min(1.8,gp)*1.5;if(v<f[n+1][b+1]){f[n+1][b+1]=v;fr[n+1][b+1]=j}}}}
    if(f[N][M]>=1e9)break;const out=[];let n=N,j=M;while(n>0||j>0){const p=fr[n][j];if(p===-1)j--;else if(p>=0){out.unshift([I[p][0],I[j-1][1]]);n--;j=p}else break}if(out.length!==N)break;best=out;const r2=out.reduce((a,q)=>a+q[1]-q[0],0)/sum;if(Math.abs(r2-r)<.01)break;r=r2}
  if(!best)return{bad:'few',n:M};return best}
