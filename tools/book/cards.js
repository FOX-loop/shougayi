  // ---- r169 分享卡：收藏冊風格（B 封面海報、C 圖鑑頁、A 檔案夾） ----
  if(typeof CardKit!=='undefined'){
    const PAPER='#f4ecd8',SHEET='#fbf7ec',INK='#3a2a1e',BROWN='#6b5240',MUTE='#9a8068',LINE='#e3d5bb',KR='#c9a26a',KRD='#a97f45',RED='#b8432f',PH='#efe4cc';
    const SERIF='"Noto Serif TC","Noto Serif SC",serif',HAND='"LXGW WenKai TC","Noto Serif TC",serif',SANS='"Noto Sans TC","Noto Sans SC",system-ui,sans-serif';
    const fit=(x,s,w)=>{if(x.measureText(s).width<=w)return s;let o=s;while(o.length>1&&x.measureText(o+'…').width>w)o=o.slice(0,-1);return o+'…'};
    const fitFont=(x,s,w,fs,min,font)=>{while(fs>min){x.font=font(fs);if(x.measureText(s).width<=w)break;fs-=2}x.font=font(fs);return fs};
    const spaced=(x,s,X,Y,sp,align='center')=>{const ch=[...s],w=ch.reduce((a,c)=>a+x.measureText(c).width,0)+sp*(ch.length-1);let cx=align==='center'?X-w/2:align==='right'?X-w:X;const al=x.textAlign;x.textAlign='left';for(const c of ch){x.fillText(c,cx,Y);cx+=x.measureText(c).width+sp}x.textAlign=al};
    const soft=(x,b=26,y=8,a=.16)=>{x.shadowColor=`rgba(80,50,20,${a})`;x.shadowBlur=b;x.shadowOffsetY=y};
    const noSh=x=>{x.shadowColor='transparent';x.shadowBlur=0;x.shadowOffsetY=0};
    async function photo(x,it,X,Y,w,h){x.save();x.fillStyle=PH;x.fillRect(X,Y,w,h);const u=thumb(it),im=await loadImg(u);
      if(im){x.beginPath();x.rect(X,Y,w,h);x.clip();
        const t=document.createElement('canvas');t.width=t.height=8;const tx=t.getContext('2d');tx.drawImage(im,0,0,8,8);const dd=tx.getImageData(0,0,8,8).data;let al=false;for(const k of [0,7,56,63])if(dd[k*4+3]<20){al=true;break}
        if(al||!it.file){const r=Math.min(w*.84/im.width,h*.84/im.height);x.drawImage(im,X+(w-im.width*r)/2,Y+(h-im.height*r)/2,im.width*r,im.height*r)}
        else{const r=Math.max(w/im.width,h/im.height);x.drawImage(im,X+(w-im.width*r)/2,Y+(h-im.height*r)/2,im.width*r,im.height*r)}}
      x.restore()}
    const corners=(x,X,Y,w,h,s=26,c='#c4ab84')=>{x.fillStyle=c;for(const [a,b,dx,dy] of [[X,Y,1,1],[X+w,Y,-1,1],[X,Y+h,1,-1],[X+w,Y+h,-1,-1]]){x.beginPath();x.moveTo(a-dx*4,b-dy*4);x.lineTo(a+dx*s,b-dy*4);x.lineTo(a-dx*4,b+dy*s);x.closePath();x.fill()}};
    const clip_=(x,X,Y,s=1)=>{x.save();x.translate(X,Y);x.scale(s,s);x.lineCap='round';x.lineJoin='round';x.lineWidth=7;x.strokeStyle='#8e959c';x.beginPath();x.moveTo(0,70);x.lineTo(0,-10);x.arc(16,-10,16,Math.PI,0);x.lineTo(32,90);x.arc(10,90,22,0,Math.PI);x.lineTo(-12,10);x.stroke();x.restore()};
    const tape=(x,cx,cy,w,rot)=>{x.save();x.translate(cx,cy);x.rotate(rot);x.fillStyle='rgba(246,236,206,.86)';x.fillRect(-w/2,-17,w,34);x.fillStyle='rgba(160,130,80,.12)';for(let i=-w/2;i<w/2;i+=9)x.fillRect(i,-17,1.5,34);x.restore()};
    let ICON=null;const icon=async()=>ICON||(ICON=await loadImg('icons/icon-192.png?v=4'));
    async function footer(x,X,Y,W_){const ic=await icon();if(ic){x.save();soft(x,6,2,.2);x.beginPath();x.roundRect?x.roundRect(X,Y,60,60,14):x.rect(X,Y,60,60);x.clip();noSh(x);x.drawImage(ic,X,Y,60,60);x.restore()}
      x.fillStyle=INK;x.textAlign='left';x.font=`900 28px ${SERIF}`;x.fillText(T('收尬意'),X+78,Y+30);x.fillStyle=MUTE;x.font=`400 19px ${SANS}`;x.fillText(T('你的 3D 收藏冊'),X+78,Y+56);
      x.textAlign='right';x.font=`400 22px ${SANS}`;x.fillText(fmtD(today()),X+W_,Y+40);x.textAlign='left'}
    const progTxt=(s,q)=>q.t&&s.id!=='show'?T('已收 {n} / {t} 件',{n:q.n,t:q.t}):T('共 {n} 件',{n:q.n});
    const label=s=>s.id==='show'?t('分享收藏'):t('我的圖鑑');
    const mk=()=>{const c=document.createElement('canvas');c.width=1080;c.height=1350;return [c,c.getContext('2d')]};
    const fonts=async()=>{try{await Promise.all([`900 40px "Noto Serif TC"`,`900 40px "Noto Serif SC"`,`400 40px "LXGW WenKai TC"`].map(f=>document.fonts.load(f,'收藏冊已收件')));await document.fonts.ready}catch(_){}};
    const pick=d=>{const its=(d.all||d.l).filter(i=>!i.want&&thumb(i));return {its,pics:its.filter(i=>i.file)}};

    // B：封面海報——一件主角收藏放在大拍立得裡，上方章名、下方署名
    CardKit.B=async function(d){await fonts();const {s,q}=d,{its,pics}=pick(d);const [c,x]=mk();const W=1080,H=1350,cc=col(s.id)||BROWN;
      x.fillStyle=PAPER;x.fillRect(0,0,W,H);
      x.fillStyle=MUTE;x.font=`500 24px ${SANS}`;spaced(x,label(s),W/2,118,10);
      x.fillStyle=INK;fitFont(x,s.name,860,86,48,f=>`900 ${f}px ${SERIF}`);x.textAlign='center';x.fillText(fit(x,s.name,860),W/2,222);
      x.fillStyle=cc;x.fillRect(W/2-34,252,68,4);
      x.fillStyle=BROWN;x.font=`400 32px ${HAND}`;x.fillText(progTxt(s,q),W/2,312);x.textAlign='left';
      const hero=pics.find(i=>i.id===CARD_HERO)||pics[0]||its[0];
      if(hero){x.save();x.translate(W/2,760);x.rotate(-.025);const PW=620,PHh=740;soft(x,40,14,.2);x.fillStyle='#fffdf7';x.fillRect(-PW/2,-PHh/2,PW,PHh);noSh(x);
        await photo(x,hero,-PW/2+30,-PHh/2+30,PW-60,PW-60);
        x.fillStyle=INK;x.textAlign='center';x.font=`400 40px ${HAND}`;const nm=cardNm(hero,its.indexOf(hero));x.fillText(fit(x,nm,PW-80),0,PHh/2-82);
        const meta=[hero.slot?'No.'+String(hero.slot).padStart(2,'0'):'',hero.date?fmtD(hero.date):''].filter(Boolean).join('  ·  ');x.fillStyle=MUTE;x.font=`400 22px ${SANS}`;if(meta)x.fillText(meta,0,PHh/2-38);x.textAlign='left';
        clip_(x,-PW/2+70,-PHh/2-34,1.1);x.restore()}
      x.fillStyle=LINE;x.fillRect(90,1196,W-180,2);await footer(x,90,1232,W-180);
      return c};

    // C：圖鑑頁——一頁紙上 3×2 相角圖鑑格，沒收到的是虛線空格
    CardKit.C=async function(d){await fonts();const {s,q}=d,{its}=pick(d);const [c,x]=mk();const W=1080,H=1350,cc=col(s.id)||BROWN;
      x.fillStyle=PAPER;x.fillRect(0,0,W,H);
      x.save();soft(x,34,10,.14);x.fillStyle=SHEET;x.fillRect(56,56,W-112,H-112);x.restore();
      const L=120,R=W-120;
      x.fillStyle=MUTE;x.font=`500 22px ${SANS}`;spaced(x,label(s),L,150,8,'left');
      x.fillStyle=INK;const pt=progTxt(s,q);x.font=`400 30px ${HAND}`;const pw=x.measureText(pt).width;
      fitFont(x,s.name,R-L-pw-40,68,40,f=>`900 ${f}px ${SERIF}`);x.fillText(fit(x,s.name,R-L-pw-40),L,232);
      x.fillStyle=BROWN;x.font=`400 30px ${HAND}`;x.textAlign='right';x.fillText(pt,R,230);x.textAlign='left';
      x.fillStyle=LINE;x.fillRect(L,266,R-L,3);if(q.t&&s.id!=='show'){x.fillStyle=cc;x.fillRect(L,266,(R-L)*Math.min(1,q.n/q.t),3)}
      const cols=3,gap=40,cw=(R-L-gap*(cols-1))/cols,chh=cw+64,top=318;
      const slots=Math.min(6,Math.max(its.length,q.t&&s.id!=='show'?q.t:0,1)),shown=its.slice(0,6),extra=its.length-6;
      const nos=new Set(shown.map(i=>i.slot));let free=1;
      for(let k=0;k<6&&k<Math.max(slots,shown.length);k++){const X=L+(k%cols)*(cw+gap),Y=top+Math.floor(k/cols)*(chh+34),it=shown[k];
        if(it){x.save();soft(x,10,3,.18);x.fillStyle='#fffdf7';x.fillRect(X,Y,cw,cw);x.restore();await photo(x,it,X+10,Y+10,cw-20,cw-20);corners(x,X,Y,cw,cw);
          x.fillStyle=INK;x.textAlign='center';x.font=`600 25px ${SERIF}`;x.fillText(fit(x,cardNm(it,k),cw-10),X+cw/2,Y+cw+44);x.textAlign='left'}
        else{x.save();x.setLineDash([10,9]);x.lineWidth=2;x.strokeStyle='#cdb894';x.strokeRect(X+1,Y+1,cw-2,cw-2);x.restore();x.fillStyle='#b59c80';x.textAlign='center';
          if(k===5&&extra>0){x.font=`600 40px ${SERIF}`;x.fillText('+'+extra,X+cw/2,Y+cw/2+14)}
          else{while(nos.has(free))free++;x.font=`400 26px ${HAND}`;x.fillText('No.'+String(free).padStart(2,'0'),X+cw/2,Y+cw/2+10);free++}x.textAlign='left'}}
      x.fillStyle=LINE;x.fillRect(L,1110,R-L,2);await footer(x,L,1146,R-L);
      return c};

    // A：檔案夾——牛皮紙檔案夾上，收藏照片用紙膠帶貼著，左上打字標籤
    CardKit.A=async function(d){await fonts();const {s,q}=d,{its}=pick(d);const [c,x]=mk();const W=1080,H=1350;
      x.fillStyle=PAPER;x.fillRect(0,0,W,H);
      // 後片＋分頁
      x.save();soft(x,30,10,.18);x.fillStyle=KRD;x.beginPath();x.moveTo(60,170);x.lineTo(60,120);x.quadraticCurveTo(60,100,80,100);x.lineTo(380,100);x.quadraticCurveTo(398,100,408,116);x.lineTo(440,170);x.lineTo(1020,170);x.lineTo(1020,1170);x.lineTo(60,1170);x.closePath();x.fill();x.restore();
      x.fillStyle='#f3e6c8';x.font=`600 30px ${SERIF}`;x.fillText(fit(x,s.name,300),92,152);
      // 露出的文件
      x.save();x.translate(560,230);x.rotate(.018);x.fillStyle=SHEET;x.fillRect(-430,-60,860,200);x.fillStyle=LINE;x.fillRect(-370,-12,300,5);x.fillRect(-370,14,420,5);x.restore();
      // 前片
      x.save();soft(x,12,-2,.15);x.fillStyle=KR;x.fillRect(60,250,960,920);x.restore();x.fillStyle='rgba(255,240,210,.35)';x.fillRect(60,250,960,3);
      // 打字標籤
      x.save();x.translate(110,300);x.rotate(-.012);soft(x,8,2,.2);x.fillStyle=SHEET;x.fillRect(0,0,560,150);noSh(x);
      x.fillStyle=MUTE;x.font=`500 20px ui-monospace,Menlo,Consolas,monospace`;spaced(x,T('收藏檔案'),26,40,6,'left');
      x.fillStyle=INK;fitFont(x,s.name,500,46,28,f=>`900 ${f}px ${SERIF}`);x.fillText(fit(x,s.name,510),26,96);
      x.fillStyle=BROWN;x.font=`400 26px ${HAND}`;x.fillText(progTxt(s,q),26,134);x.restore();
      // 印章
      x.save();x.translate(890,372);x.rotate(-.2);x.strokeStyle=RED;x.globalAlpha=.85;x.lineWidth=5;x.beginPath();x.arc(0,0,66,0,7);x.stroke();x.lineWidth=2;x.beginPath();x.arc(0,0,56,0,7);x.stroke();
      x.fillStyle=RED;x.textAlign='center';x.font=`900 34px ${SERIF}`;x.fillText(T('已收'),0,0);x.font=`600 22px ${SANS}`;x.fillText(String(q.n),0,32);x.restore();x.textAlign='left';
      // 照片
      const shown=its.slice(0,6),n=shown.length,cols=n<=2?n:n<=4?2:3,rows=Math.ceil(n/cols)||1,aw=900,ah=640,cw=aw/cols,rh=ah/rows,ps=Math.min(cw-56,rh-80,330);
      for(let k=0;k<n;k++){const it=shown[k],cx=60+30+cw*(k%cols)+cw/2,cy=500+rh*Math.floor(k/cols)+rh/2;x.save();x.translate(cx,cy);x.rotate([-.035,.025,-.015,.03,-.025,.015][k]);
        soft(x,12,4,.22);x.fillStyle='#fffdf7';x.fillRect(-ps/2-12,-ps/2-12,ps+24,ps+64);noSh(x);await photo(x,it,-ps/2,-ps/2,ps,ps);
        x.fillStyle=INK;x.textAlign='center';x.font=`400 ${Math.round(Math.max(20,ps*.085))}px ${HAND}`;x.fillText(fit(x,cardNm(it,k),ps),0,ps/2+38);x.textAlign='left';
        tape(x,0,-ps/2-12,ps*.42,[.04,-.05,.03,-.03,.05,-.04][k]);x.restore()}
      if(its.length>6){x.fillStyle='#5a4330';x.font=`600 28px ${SERIF}`;x.textAlign='right';x.fillText(T('還有 {n} 件',{n:its.length-6}),990,1140);x.textAlign='left'}
      await footer(x,90,1230,W-180);
      return c};
  }
