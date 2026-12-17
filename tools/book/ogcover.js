    // ---- r169 分享連結預覽圖（每個分享各自的封面）：收藏冊風格 ----
    if(typeof ogCover==='function')ogCover=async function(sel){await fonts();
      const its=items.filter(i=>sel.get(i.seriesId)?.has(i.id)&&!i.want&&thumb(i)),hero=its.find(i=>i.file)||its[0];const ss=[...sel].filter(([,v])=>v.size).map(([k])=>series.find(x=>x.id===k)).filter(Boolean);
      const W=1200,H=630,c0=document.createElement('canvas');c0.width=W;c0.height=H;const x=c0.getContext('2d');
      x.fillStyle=PAPER;x.fillRect(0,0,W,H);x.save();soft(x,30,10,.14);x.fillStyle=SHEET;x.fillRect(40,40,W-80,H-80);x.restore();
      const L=110,TW=hero?560:900;
      const on=prof().name;x.fillStyle=MUTE;x.font=`500 22px ${SANS}`;spaced(x,on?t('{n} 分享了',{n:on}):T('收藏檔案'),L,140,on?3:8,'left');
      const nm=ss.length===1?ss[0].name:(ss.map(z=>z.name).join('、')||t('我的收藏'));x.fillStyle=INK;fitFont(x,nm,TW,84,44,f=>`900 ${f}px ${SERIF}`);x.fillText(fit(x,nm,TW),L-4,250);
      x.fillStyle='#8a5a2b';x.fillRect(L,290,60,3);
      x.fillStyle=BROWN;x.font=`400 34px ${HAND}`;x.fillText(t('{n} 件收藏',{n:its.length}),L,356);
      await footer(x,L,470,TW);
      if(hero){x.save();x.translate(880,315);x.rotate(.03);const PW=330,PHh=400;soft(x,26,10,.22);x.fillStyle='#fffdf7';x.fillRect(-PW/2,-PHh/2,PW,PHh);noSh(x);
        await photo(x,hero,-PW/2+18,-PHh/2+18,PW-36,PW-36);x.fillStyle=INK;x.textAlign='center';x.font=`400 26px ${HAND}`;x.fillText(fit(x,cardNm(hero,0),PW-40),0,PHh/2-24);x.textAlign='left';
        clip_(x,-PW/2+44,-PHh/2-22,.8);x.restore()}
      return await new Promise(r=>c0.toBlob(r,'image/jpeg',.9))};
