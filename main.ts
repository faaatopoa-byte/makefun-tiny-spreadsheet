// tiny-spreadsheet v5: engine ruang-generator (Brotli-11 + base85)
// Dekode base85 di bawah melewati karakter ' \ dan backtick.
import{readdirSync as d,readFileSync as r,mkdirSync as m,writeFileSync as w}from'fs';
import zlib from'zlib';
const p =
',014K-#O92t57=5lu^qSdVTi8tJDfsr+&-vwRfE1r]&X_b>G/YpT5D3bZf-&)zrUg@l,g2RKP8nIk(n8cR(=S1ohyGZu<))UI=hU7E[vK(tU*AB:4?l*#-ss^>YNH=/Ds/B5y?W?7j?*gA0JpqXuN*V]DgLY%r&l<H;m.tpzG0&C:?uOvWEa^8*z#<%*REv1aWR;#O[iM*,i1^+gQE2AQyXIzc*/,d4K46*k6p?o20+0>_y)]$onw56;(b$SALkY7BRttoRz$a,s:^7o7Ns[c0Ht##RfbAqIy&rtT+y:imk<hKo#apT@>uqsTE;v<7Y*6-rR+Li?;RuC?GR%Wao+cBPkS+eT?Ws)Kk*n2Gwfw)t-dw(i]Uc^uVndh+[ZI@8AVX$ng:cw2X[U8*uFoeoQbLdOG7;n)5gVjC3GYepHrUeG/sFnO,];#uv7A0k?Jj9+:NF=vI[;FU--NbX/eK?,)7T9PRJRh317^g_l%]w&(T*Y&Rxi;,3do@t>s2TiuiIaUrV^;:qvnSc@e6xtpT7_,Xco:2c&[tZR/%#AUX;EFal;];%/T<B-,.kdmU%_@3pIwsEW1kbY[2z<:+5d&ae^DD5(7FxN_]K7:k9>VNH2&v?@2D%RwMIbpKR(&Fh-+NGKNlS*?=4uyO7K7o:V3LnX>%HN_e:,Jo1#<#O^FDSt:Dk]BdJAkN/.9R.h]*+qVfmhbrlZ-pqs%epEg;ekuiDy,-pV$WK(zE^jWRJ6toi6&<DBwe.L4Q1?Cr(4GZ,3EAi=%#QX0rfhkH=b1]OR>G^qmEl7$Nv.iy?oF+>X64ww1.:D8A6*N.db.lJ1;_p?:#muDcOF$GZS^+Y@?<4S:2Zh4Vy51q)t&TI&%0]9^4Y&8NIQ?fTX8qFvNfdVut+bugXZ#bHm7LEQk.:#)x/>^6UuvI<3[?Ii:r[9irEcij@G-[;YtF3tI,)FZRfFc5jXxZ#&KtXVOwI=h2ssJb:i4kQRa:W:559b1GP,fHdsz;e.Kx$ZtRB+-I+t/m_07x;L&4;<N$MDrm^oHb&S7twC<ja[NFx?n_hzD]4Zq;iuHtbc@q$q6-<7rz[ZmCW/EED0Bl]r8UPy]oAth<hdQu(3$uTkauRZPuZC;Bb)]jw+/c<XSU5ssrZ+VMG@K$@MDq?:wLqjP:2Qy.ZhKZU,I(J4Xs5Ue=ma++^s?11RPcyxnVqevs/m[+2<OlE&%kY,XKt=33Gk[*+p+/[8D=n?mkFh#v?$Hl4weNQF/nE*nOOoLoFhDt:7Amlh3(%3%CWwuA>OrQCF<Hp5o,]KRUW:aTN2DxRCP9x;;u?8/ficXT[8sIhqt6[/meSE^nC6$&W:;enx-<O/l6e:i-3(H*HlkS<4tF=)GNAOkM-(f)9RgS1hgy/-;^gKm>s,B]7WxrN>$Z1><g-lN?E@Pe^a<S7pgbqrvW@u38.e7*x6eDf3cnrjYM1FZ_cK4E+RIv4&t(+:-p4VMsu(#>l.R?8)jghW(81(8$M^.=I%&8qQ7?HGIK5K?#?9mCR:Z&x?vaC,fGRT50$za$rmzzlj2ne4&ss0xuPRAj+&UkFBmh*?Es+-CB^SFeSHM2k:CP]YN:-ZVT)Z*-b0D?fsC/_Nv($pt=wCcM-1=)$d/4&Udv0^:RQ8r4.-%+a(]a*nQ1g8W+%%KUUX)65tWTR.Vu/(]oilxyU2z-K:mosLjS[pVvk[e2vdfI.?egEv*&L9](r,9C###7>yubV<k[k7M/#FOur*5bsOKL2+%C=kUR,_j-NbrCw[M7Nu^U=y7q7C=HWif.sSU1&uGR4%WM)w*Zt?7yg3:71p)-^4,+S]ZD];)TM<ZU0lT#-M3yItb@ZOvo^kwzXtr?ie9[f?R,+/:e;=#TI*+@:J:$t(y_a<o^;?a@-0%TXexnl.e0mkJ_sgW+up.0V-tQ(SG3]qi3u[>NtHzjeh7wBL#GXsy$+)rDZ$:RfZ71ju/U5LtzH74n/**R,KUpV61k/D?aWZsRECIQrSr$3YQn9dJQ_J_Bed7mwyqZE<z6FI.hXSmMk4VpSIX&dE*^xwAHk;ua9;u^aj[;c&[02x6d6b<p?U(&5<BA(zpJ$o0SZVitj(:k9=[oC$01=9_*MoKl,^PQtJTS$webIk7)+o4N9TyjA5.%E(]f63:Ok8jYmWSj;p?sm@tZ]tfvBaqlDA;e-T<x+0uhI+tBjWeoBfW*(O0C7d(o3A_(W#djS1IICg2MAJ-jmV:rBRVGMBj<04@taFZ4G6s=?vg.B^f(Ox&y,q.9*YD2G4IOfpEE8)-]?l-%P^$$#KotNWBrI%ZnO0sJ-NML2EIL]w@WKUJW[Al%>UfaZO#nw2Z=6jVY/<B#mLJ/)X:7F]2,R+vpg^x/<BPJv>/>4l.CWq$3kL&OQXWB>xcYDWDvUg@g6Np)+kAhASf*6$L#kub&EQkaa-<J8wq1.Nz0/G3zN7AbZfyHdu';

const b:number[]=[];
let v=0;
let n=0;
for(const ch of p){
  let c=ch.charCodeAt(0)-35;
  if(c>61)c-=1;
  if(c>57)c-=1;
  if(c>4)c-=1;
  v=v*85+c;
  n+=1;
  if(n===5){
    b.push((v>>>24)&255,(v>>>16)&255,(v>>>8)&255,v&255);
    v=0;
    n=0;
  }
}
// Jalankan engine hasil dekompresi dengan helper fs yang sama.
const s=zlib.brotliDecompressSync(Buffer.from(b)).toString('utf8');
new Function('d','r','m','w',s)(d,r,m,w);
