import F from'fs'
import z from'zlib'
let p='gNA9gbXS_rs(45kaRQ>zJIZkxYWP:uD]Z<WkZL+C:@0M7^173*W_Or^G/Dkm^394cm]]i9KYA-gs<`w@xHi]L+[`o?0xAjptf=[PeJP<C>1ID[*nKQwvg^kfoUd0omU3-X;@1u.FrIllCNX/YEc[56p.Vux3We[WIo.Lyb/)]3CA=X{rcz4Zl.ydTB3LV,j3zV(09`jGNL*U_+,nc3Hq>[=-yAqUAER/nZ0I@C-we1FIV|G:OSop[9-esjEL@|dYPZzh69U2)J9py<+88tA,H3,OoKn[Rarb?hD<)Z[hpEtf;]0_W{2W/69C6+{NCh<:X0r4Wnm}K<Nk:,[=Y*5sM,]x<PYn=3GM+lnu,5w6:GO9ebrqef{<.b25-b=HB)l.X4Ns@UQ0rnaCV/Pa:q|qeG)CG>U@3nzT;2=[vKQiWgeRf=LPRqmL,/}7u}--7P0+]`@(9H89*4OSS0bw7c/u1M0@:p=mJFqr]PVe(g}:tWtp+?)k.`TA^u7I[Y^3@yS6>A@e@VPyTUaS}4giBYE7B}T5@K1l=lAY]8K},A4b8v?KJSs?BhJ)g3_(3^GrJQLI]K1Mi9u;-_8+8e>PES]=fY04[)3MM.9/pYOsu74W+KN}eCTu<d]H(,aSOk-zpRw.khDl=G;Iy64G`5[w`b6jNii[`grV:`uL7i?tJY08i@.uw_+3{]1R|aa2GKRl9p,TMUW34E;k8paufs5@i1@_@N6IPoAATk^X45]VnY{bA82^u[Bm/T:ZW8nA`qzqPnO[l.iVr|RK8K:qNPHI>(=^KEa8Rl^ec3J3ok4b|mfR`rMjjw3q/DtYh+ck2VHg9vX;`<eFB@cN0Q]sYHFO`bWFFBn:aiJ3;GMBCW*3k,3zJYeIoM[]4=`3VBm5-yTC*tQ8RCGT]^H@1b66k)gPcce]v?iBkf*{IVX{BZki/XR3ak^a_E{@dc8v}p;F8@EYqIF]K5niaK<b19blsDL?njuh=ASDt*83ho=KbM@wwh9P-;Ur)S.LhEgu[kQUBlrnTA3AJi}T?|j[ZeZF7?kc,U*csvfNqt,LodTH_?Ca]b7l+)BrqauR[G_a9^wXkZzLePGBPB*7@p7ggz]u<u.FQWWh9IuAvzvEgD,aPXL{tWnYtuVnvFJ{30Q4cxwoTc0}Pu+duV::r>aW9l>Ag<ZLGI]qz7x+KB9C,8VJoc:FFErH7Z.sur}^tXW}1PD>5HP9y3>o>}|wOj(uheBh>5tM>vdAK+2wwr5u3KrjIsaMR]GRiK;FY>.ZTV8;;]pVx^STkNMrz=7.RrL9D=`viBTZ^_q(WL;uNUkLUnHmdZ0Hr9Bf+`z3JzIucNZq]3y:mNF86RaCcXE1E`jduWucXx{Qm0.Zp4X=/V6y^WAF98TWZhg4jtfpsmaHXJHL,en)JDTX3hhU]/1AOsgbN]v1_w5YLUPv4HF)l(1mEJ2Zt8YO(akb)5R]48TWet<O`r<sBaJYg9lFWOr5hojV:(fTIu.hz9[qs/FigEb(tPu]Ll_U_mH),A[R=|E*GUQ-(lJ*Ti<Zfolm^:k`^<Tw(-wO5[7e3@d2zN|FZ>_r:EQ*IN4(]=j[+iubEYNLM:z<*zy.eDcv3qfWoMcCq6YSk*=.fF+VnU3qL*.miu0;uNV2w49zAg9p:HCY8x}E(.Q<j?UIOh0ed=|k[TIq/q91`ehbzndMqOa/QFVeVBB)^R+E)Y=P/l3x<5*qP_>tuAU`J2tgNkF^z4HR>RY6c}NE-q|a6trNQGPOcQxp([;I)msm,PBvsWiD@6WxliNDe,*E5>3@u2cxuJQ8Rc2?HSuJqhpARil;ruj)/{B1i,_krx.oze>J5ar>ys0J,:a/{*a]i86^|QCknfC_JYyb5A=kS.ed5,^-BmM)`TI^0^Wsi=PJhW;{U@*X=M1H7:E(59?|Qn4=R^^)ij;zKaT^1xva/sW6Ht}I</RJO.-u_EKYFLqQYq[a0qt<)d])POv(eOy}h[DECAd]-{7@3tYTz?'
let b
b=[]
let i=0
let j
let k
let x
for(;i<p.length;i+=5){
x=j=0
for(;j<5;){
k=p.charCodeAt(i+j++)
x=x*85+k-40-(k>92)
}
b.push(x>>24,
x>>16&255,
x>>8&255,
x&255)
}
b.length=1590
Function('F',
z.brotliDecompressSync(
Buffer.from(b)))(F)
