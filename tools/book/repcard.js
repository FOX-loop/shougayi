    // ---- r169 收藏月報分享圖：收藏冊風格 ----
    if(typeof repCard==='function')repCard=async function(){const d=RP.d;await fonts();
      const W=1080,H=1920,[c0]=[document.createElement('canvas')];c0.width=W;c0.height=H;const x=c0.getContext('2d');
      x.fillStyle=PAPER;x.fillRect(0,0,W,H);x.save();soft(x,40,12,.14);x.fillStyle=SHEET;x.fillRect(60,60,W-120,H-120);x.restore();
      const L=130,R=W-130;
      x.fillStyle=MUTE;x.font=`500 26px ${SANS}`;spaced(x,T('收尬意'),L,178,10,'left');
      const nm=prof().name;if(nm){x.fillStyle=BROWN;x.font=`400 40px ${HAND}`;x.fillText(fit(x,t('{n} 的',{n:nm}),520),L,256)}
      const l1=d.k==='m'?monName(d.key):d.key,l2=d.k==='m'?t('收藏月報'):t('收藏回顧');x.fillStyle=INK;
      fitFont(x,l1,520,110,60,f=>`900 ${f}px ${SERIF}`);x.fillText(fit(x,l1,540),L,nm?386:356);fitFont(x,l2,540,110,60,f=>`900 ${f}px ${SERIF}`);x.fillText(fit(x,l2,560),L,nm?508:478);
      const mi=await loadImg(document.getElementById('rpMi')?.src);if(mi){const s=Math.min(300/mi.width,300/mi.height),w=mi.width*s,h=mi.height*s;x.save();x.translate(820,400);x.rotate(.05);soft(x,24,12,.22);x.drawImage(mi,-w/2,-h/2,w,h);x.restore()}
      x.fillStyle=LINE;x.fillRect(L,590,R-L,2);
      x.fillStyle=MUTE;x.font=`500 34px ${SANS}`;x.fillText(t(d.k==='m'?'這個月你收進了':'今年你收進了'),L,676);
      x.fillStyle=INK;x.font=`900 210px ${SERIF}`;const ns=String(d.n);x.fillText(ns,L-8,888);const nw=x.measureText(ns).width;x.fillStyle=BROWN;x.font=`600 52px ${SERIF}`;x.fillText(t('件收藏'),L+nw+16,880);
      const mid=W/2;x.fillStyle=LINE;x.fillRect(L,948,R-L,2);x.fillRect(mid,990,2,150);
      x.fillStyle=MUTE;x.font=`500 32px ${SANS}`;x.fillText(t('集滿'),L,1030);x.fillText(t('活躍天數'),mid+50,1030);
      x.fillStyle=INK;x.font=`900 100px ${SERIF}`;x.fillText(String(d.done.length),L,1140);x.fillText(String(d.days),mid+50,1140);
      x.fillStyle=LINE;x.fillRect(L,1190,R-L,2);let y=1270;
      if(d.top[0]){x.fillStyle=MUTE;x.font=`500 32px ${SANS}`;x.fillText(t('最常收的系列'),L,y);x.fillStyle=INK;x.font=`900 60px ${SERIF}`;x.fillText(fit(x,d.top[0].s.name,R-L),L,y+82);y+=170}
      x.fillStyle=MUTE;x.font=`500 32px ${SANS}`;x.fillText(t('收藏人格'),L,y);x.fillStyle=RED;x.font=`400 64px ${HAND}`;x.fillText(fit(x,d.pers.t,R-L),L,y+86);
      const th=d.got.slice(-5),n=th.length,ps=150,gap=(R-L-ps*5)/4;
      for(let k=0;k<n;k++){const it=th[k],cx=L+ps/2+k*(ps+gap),cy=1652;x.save();x.translate(cx,cy);x.rotate([-.04,.03,-.02,.04,-.03][k]);soft(x,10,4,.2);x.fillStyle='#fffdf7';x.fillRect(-ps/2-10,-ps/2-10,ps+20,ps+20);noSh(x);await photo(x,it,-ps/2,-ps/2,ps,ps);x.restore()}
      await footer(x,L,1752,R-L);
      return c0};
