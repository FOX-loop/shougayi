(function(){
  const H=document.documentElement;if(!H.classList.contains('book'))return;
  const LG=()=>{try{return LANG}catch(_){return /^en/.test(H.lang||'')?'en':'zh-TW'}};
  // 三語字串：鍵＝繁中，值＝[簡中, 英文]
  const D={'{n}的收藏冊':['{n}的收藏册',"{n}'s Collection Book"],'我的收藏冊':['我的收藏册','My Collection Book'],'目錄':['目录','Contents'],'展覽':['展览','Display'],
    '翻頁聲音':['翻页声音','Page sounds'],'封面、翻頁、貼上收藏的紙張聲':['封面、翻页、贴上收藏的纸张声','Leather cover and paper sounds'],'上次翻到：{s}':['上次翻到：{s}','Last opened: {s}'],
    '收尬意':['收尬意','ShouGaYi'],'吉祥物：{s}':['吉祥物：{s}','Mascot: {s}'],'選一件收藏當吉祥物，就會壓在這裡':['选一件收藏当吉祥物，就会压在这里','Pick a mascot and it will be embossed here'],
    '收錄 {n} 件 · {c} 章':['收录 {n} 件 · {c} 章','{n} items · {c} chapters'],' · 集滿 {f} 章':[' · 集满 {f} 章',' · {f} complete'],'翻開收藏冊':['翻开收藏册','Open the book'],
    '系列標籤':['系列标签','Series tabs'],'闔上收藏冊，回到封面':['合上收藏册，回到封面','Close the book and go back to the cover'],'闔上':['合上','Close'],'第 {n} 章':['第 {n} 章','Chapter {n}'],
    '目　錄':['目　录','Contents'],'共 {n} 件收藏・{c} 章':['共 {n} 件收藏・{c} 章','{n} items · {c} chapters'],'開新的一章':['开新的一章','New chapter'],'滿':['满','Full'],
    '編輯系列':['编辑系列','Edit series'],'製作分享卡':['制作分享卡','Make a share card'],'已收 {n} / {t} 件':['已收 {n} / {t} 件','Got {n} / {t}'],'已收 {n} 件':['已收 {n} 件','Got {n}'],'想要':['想要','Want'],
    '還差 {n} 件！':['还差 {n} 件！','{n} to go!'],'這章集滿了！':['这章集满了！','Chapter complete!'],'貼上你的收藏吧':['贴上你的收藏吧','Add your items here'],'貼上':['贴上','Add'],'集滿':['集满','Done'],
    '收尬意 ShouGaYi':['收尬意 ShouGaYi','ShouGaYi'],'開發者':['开发者','by'],'第 1 版':['第 1 版','1st ed.'],'我的':['我的','MY'],'藏書':['藏书','BOOK'],
    '這裡會壓上<br>你的吉祥物':['这里会压上<br>你的吉祥物','Your mascot<br>goes here'],'一本新的收藏冊':['一本新的收藏册','A New Collection Book'],
    '第二步':['第二步','Step 2'],'替你的收藏冊寫上名字':['替你的收藏册写上名字','Name your collection book'],'這本冊子屬於':['这本册子属于','This book belongs to'],'寫上你的名字':['写上你的名字','Your name'],
    '封面會寫成：':['封面会写成：','The cover will read: '],'寫好了':['写好了','Done'],'略過，先叫「我的收藏冊」':['跳过，先叫“我的收藏册”','Skip, call it “My Collection Book”'],'之後可以在設定裡改':['之后可以在设置里改','You can change it later in Settings']};
  const T=(k,o)=>{const l=LG(),d=D[k];let v=l==='en'?(d?d[1]:k):l==='zh-CN'?(d?d[0]:k):k;if(o){v=v.replace(/\{(\w+)\}/g,(z,x)=>o[x]??'');if(l==='en')v=v.replace(/(^|\D)1 (item|chapter)s\b/g,'$11 $2')}return v};
  const E=(t,a={},h='')=>{const e=document.createElement(t);for(const k in a)e.setAttribute(k,a[k]);e.innerHTML=h;return e};
  const es=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const bookName=()=>{let n='';try{n=(prof().name||'').trim()}catch(_){}return n?T('{n}的收藏冊',{n}):T('我的收藏冊')};
  const ser=()=>{try{return series.slice()}catch(_){return []}};
  const PAL=['#a8cf7e','#8cc6b4','#b9b1e3','#f2b27a','#e3bb52','#e98fa2','#7fb3d6'];
  const colr=id=>{let c='',k=0;try{const L=series;k=Math.max(0,L.findIndex(x=>x.id===id));c=(L[k]||{}).color||''}catch(_){}const m=/^#?([0-9a-f]{6})$/i.exec(c);if(m){const v=parseInt(m[1],16),r=v>>16,g=v>>8&255,b=v&255;if(.299*r+.587*g+.114*b<225)return '#'+m[1]}return PAL[k%PAL.length]};
  const full=x=>{try{const q=prog(x);return q.t>0&&q.p>=1}catch(_){return false}};
  // 吉祥物牛皮壓印：去背圖只留明暗，壓進皮革、描金邊
  const FILTER='<filter id="bkPress" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="2.2" result="bump"/><feDiffuseLighting in="bump" surfaceScale="3" diffuseConstant="1.05" lighting-color="#fff" result="light"><feDistantLight azimuth="235" elevation="50"/></feDiffuseLighting><feFlood flood-color="#8d4c2d" result="hide"/><feBlend in="light" in2="hide" mode="multiply" result="lit"/><feColorMatrix in="SourceGraphic" type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.09  0 0 0 0 0.04  -0.9 -1.6 -0.4 0 1.75" result="ink"/><feComposite in="ink" in2="SourceAlpha" operator="in" result="inkIn"/><feComposite in="lit" in2="SourceAlpha" operator="in" result="body"/><feMorphology in="SourceAlpha" operator="dilate" radius="2.4" result="fat"/><feComposite in="fat" in2="SourceAlpha" operator="out" result="rim0"/><feFlood flood-color="#e8c27a"/><feComposite in2="rim0" operator="in" result="rim"/><feMerge><feMergeNode in="rim"/><feMergeNode in="body"/><feMergeNode in="inkIn"/></feMerge></filter>';
  const PLACE='<g fill="none" stroke="#e8c27a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M44 140 C28 104 44 60 88 52 C104 36 132 40 144 60 C172 72 176 116 156 140 Z" fill="#8a4a2c"/><circle cx="92" cy="96" r="6" fill="#e8c27a"/><circle cx="132" cy="96" r="6" fill="#e8c27a"/><path d="M104 116 Q112 124 120 116"/></g>';
  function emboss(){
    let src='',nm='';try{const m=mascIt();if(m){src=thumb(m)||'';nm=m.name||''}}catch(_){}
    const img=src?`<image href="${es(src)}" x="10" y="10" width="180" height="180" preserveAspectRatio="xMidYMid meet" filter="url(#bkPress)"/>`:PLACE;
    return {svg:`<svg viewBox="0 0 200 200" aria-hidden="true"><defs>${FILTER}</defs>${img}</svg>`,nm};
  }
  function navHTML(){return `<button type="button" class="nv" data-nav="col">${T('目錄')}</button><button type="button" class="nv st" data-nav="stage">${T('展覽')}</button>`}
  // 側標籤只放短名：去掉「範例：」這類前綴，超過 4 個字就截斷加「…」
  function tabNm(n,lim){n=String(n||'').replace(/^(範例|范例|Example)\s*[:：]\s*/i,'').trim();const a=[...n],m=lim?(/[㐀-鿿]/.test(n)?lim:Math.round(lim*1.8)):(/[㐀-鿿]/.test(n)?4:9);return a.length>m?a.slice(0,m).join('').trim()+'…':n}
  function tabsHTML(lim){return ser().map(x=>`<button type="button" data-bk="${es(x.id)}" class="${full(x)?'full':''}" style="--c:${es(colr(x.id))}" aria-label="${es(x.name)}" title="${es(x.name)}">${es(tabNm(x.name,lim))}</button>`).join('')}


  // ---- 音效：程式即時合成（牛皮封面、紙張翻頁、貼上）----
  let AC=null;const sndOn=()=>{try{return localStorage.getItem('bk.snd')!=='0'}catch(_){return true}};
  const ac=()=>{if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(_){}}if(AC&&AC.state==='suspended')AC.resume();return AC};
  document.addEventListener('pointerdown',()=>{if(sndOn())ac()},{capture:true,passive:true});
  function noise(c,dur){const b=c.createBuffer(1,Math.ceil(c.sampleRate*dur),c.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;l=(l+0.04*w)/1.04;d[i]=w*0.6+l*3}const s=c.createBufferSource();s.buffer=b;return s}
  function flip(v=1){const c=sndOn()&&ac();if(!c)return;const t=c.currentTime,d=.42,s=noise(c,d),f=c.createBiquadFilter(),g=c.createGain();
    f.type='bandpass';f.Q.value=.8;f.frequency.setValueAtTime(700,t);f.frequency.exponentialRampToValueAtTime(3200,t+.18);f.frequency.exponentialRampToValueAtTime(1400,t+d);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.32*v,t+.05);g.gain.linearRampToValueAtTime(.18*v,t+.16);g.gain.exponentialRampToValueAtTime(.001,t+d);
    s.connect(f).connect(g).connect(c.destination);s.start(t);s.stop(t+d)}
  function thump(){const c=sndOn()&&ac();if(!c)return;const t=c.currentTime,o=c.createOscillator(),g=c.createGain();
    o.type='sine';o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(48,t+.2);g.gain.setValueAtTime(.55,t);g.gain.exponentialRampToValueAtTime(.001,t+.26);o.connect(g).connect(c.destination);o.start(t);o.stop(t+.3);
    const s=noise(c,.12),f=c.createBiquadFilter(),h=c.createGain();f.type='lowpass';f.frequency.value=600;h.gain.setValueAtTime(.35,t);h.gain.exponentialRampToValueAtTime(.001,t+.12);s.connect(f).connect(h).connect(c.destination);s.start(t)}
  function snap(){const c=sndOn()&&ac();if(!c)return;const t=c.currentTime,s=noise(c,.08),f=c.createBiquadFilter(),g=c.createGain();
    f.type='highpass';f.frequency.value=1800;g.gain.setValueAtTime(.5,t);g.gain.exponentialRampToValueAtTime(.001,t+.07);s.connect(f).connect(g).connect(c.destination);s.start(t);
    const o=c.createOscillator(),h=c.createGain();o.frequency.setValueAtTime(420,t);o.frequency.exponentialRampToValueAtTime(160,t+.08);h.gain.setValueAtTime(.25,t);h.gain.exponentialRampToValueAtTime(.001,t+.1);o.connect(h).connect(c.destination);o.start(t);o.stop(t+.12)}
  // 換頁、開詳情 → 翻頁聲；存檔 → 啪
  let lastPg=null;new MutationObserver(()=>{const p=document.querySelector('.page.on')?.id;if(p&&p!==lastPg){if(lastPg)flip();lastPg=p}}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class']});
  const dlgOpen=new WeakSet();new MutationObserver(ms=>{for(const m of ms){const d=m.target;if(d.tagName!=='DIALOG')continue;if(d.open&&!dlgOpen.has(d)){dlgOpen.add(d);if(d.id==='dDet'||d.id==='dItem')flip(.7)}else if(!d.open)dlgOpen.delete(d)}}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
  document.addEventListener('click',e=>{if(e.target.closest('#bSave,#fItem button[type=submit]'))snap();if(e.target.closest('#bkTabs [data-bk]'))flip()},true);
  // 設定頁加「翻頁聲音」開關
  function addSndRow(){const sq=document.querySelector('#pSet .acct.sq');if(!sq||document.getElementById('bkSnd'))return;
    const r=E('div',{class:'acct bk-snd','data-i18n-skip':''},`<div class="acct-av"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg></div><div class="acct-tx"><b>${T('翻頁聲音')}</b><span>${T('封面、翻頁、貼上收藏的紙張聲')}</span></div><button type="button" class="sw" id="bkSnd" role="switch" aria-checked="${sndOn()}" aria-label="${T('翻頁聲音')}"><i></i></button>`);
    sq.parentNode.insertBefore(r,sq);
    r.querySelector('#bkSnd').onclick=e=>{const on=!sndOn();try{localStorage.setItem('bk.snd',on?'1':'0')}catch(_){}e.currentTarget.setAttribute('aria-checked',on);if(on)flip()}}

  // ---- 封面 ----
  const cv=E('div',{id:'bkCover',hidden:'','data-i18n-skip':''});document.body.appendChild(cv);
  function paintCover(){
    const S0=ser(),n=(()=>{try{return realI().filter(i=>!i.want&&!i.ghost).length}catch(_){return 0}})(),f=S0.filter(full).length;
    const m=emboss();
    let last='';try{const id=localStorage.getItem('bk.last');const s=S0.find(x=>x.id===id);if(s)last=T('上次翻到：{s}',{s:s.name})}catch(_){}
    cv.innerHTML=`<div class="bk"><div class="spine"></div><div class="frame"></div><div class="corner t"></div><div class="corner b"></div>
      <div class="in"><div class="k">◆ ${T('收尬意')} ◆</div><h1>${es(bookName())}</h1>
      <div class="badge"><div>${m.svg}</div></div><div class="mn">${m.nm?es(T('吉祥物：{s}',{s:m.nm})):T('選一件收藏當吉祥物，就會壓在這裡')}</div>
      <div class="st">${T('收錄 {n} 件 · {c} 章',{n,c:S0.length})}${f?T(' · 集滿 {f} 章',{f}):''}</div>
      <button type="button" class="go">${T('翻開收藏冊')}</button><div class="last">${es(last)}</div></div>
      <div class="tabs">${tabsHTML()}</div><div class="rib"></div></div>`;
  }
  function openBook(then){cv.classList.add('open');try{sessionStorage.setItem('bk.open','1')}catch(_){}setTimeout(()=>{cv.hidden=true;cv.classList.remove('open');then&&then()},matchMedia('(prefers-reduced-motion: reduce)').matches?0:900)}
  cv.addEventListener('click',e=>{
    const t=e.target.closest('[data-bk]');if(t){thump();setTimeout(()=>flip(1.1),180);openBook(()=>goSer(t.dataset.bk));return}
    if(e.target.closest('.go')){thump();setTimeout(()=>flip(1.1),180);openBook()}
  });
  function showCover(){paintCover();cv.hidden=false}
  function closeBook(){if(!cv.hidden)return;paintCover();cv.classList.add('open');cv.hidden=false;void cv.offsetWidth;flip(1.1);
    requestAnimationFrame(()=>{cv.classList.remove('open');setTimeout(thump,matchMedia('(prefers-reduced-motion: reduce)').matches?0:780)});
    try{sessionStorage.removeItem('bk.open')}catch(_){}}

  // ---- 右側系列標籤 ----
  const tb=E('nav',{id:'bkTabs','aria-label':T('系列標籤'),'data-i18n-skip':''});document.body.appendChild(tb);
  // 闔上：從頁面上緣垂下的緞帶書籤（在側標籤上方，不擋內容）
  const rb=E('button',{id:'bkClose',type:'button','aria-label':T('闔上收藏冊，回到封面'),'data-i18n-skip':''},`<span>${T('闔上')}</span>`);document.body.appendChild(rb);
  rb.addEventListener('click',()=>{rb.classList.add('pull');setTimeout(()=>{rb.classList.remove('pull');closeBook()},180)});
  function goSer(id){try{localStorage.setItem('bk.last',id)}catch(_){}try{openSP(id)}catch(_){}}
  tb.addEventListener('click',e=>{if(e.target.closest('[data-close]')){closeBook();return}const n=e.target.closest('[data-nav]');if(n){try{if(!pg('pHome').classList.contains('on'))pg('spBack')?.click()}catch(_){}setTimeout(()=>{try{setTab(n.dataset.nav)}catch(_){}},60);flip();return}const t=e.target.closest('[data-bk]');if(t)goSer(t.dataset.bk)});
  let sig='';
  // 系列多時：標籤一起變矮、名字少顯示幾個字；還是放不下就能上下捲，目前那張自動捲進來
  function fitTabs(){const ad=document.querySelector('.adbar'),ar=ad&&getComputedStyle(ad).visibility!=='hidden'?ad.getBoundingClientRect():null;
    const bottom=ar&&ar.height?ar.top:innerHeight,avail=Math.max(160,bottom-120-12);tb.style.maxHeight=avail+'px';
    const bs=[...tb.children],n=bs.length;if(!n)return;bs.forEach(b=>{b.style.minHeight='';b.style.maxHeight=''});
    const need=bs.reduce((a,b)=>a+b.offsetHeight,0)+6*(n-1);
    if(need>avail){const per=Math.max(40,Math.floor((avail-6*(n-1))/n)),lim=Math.max(1,Math.floor((per-14)/15));
      tb.querySelectorAll('[data-bk]').forEach(b=>{const s=ser().find(x=>x.id===b.dataset.bk);if(s)b.textContent=tabNm(s.name,lim)});
      bs.forEach(b=>{b.style.minHeight=per+'px';b.style.maxHeight=per+'px'})}
    tb.classList.toggle('scroll',tb.scrollHeight>tb.clientHeight+2);const a=tb.querySelector('.on');if(a&&tb.classList.contains('scroll'))a.scrollIntoView({block:'nearest'})}
  addEventListener('resize',()=>{sig=''});
  function paintTabs(){
    const on=document.getElementById('pSeries')?.classList.contains('on')?(typeof spS!=='undefined'?spS:null):null;
    const k=JSON.stringify(ser().map(x=>[x.id,x.name,colr(x.id),full(x)]))+on;
    const tabNow=pg('pHome')?.classList.contains('on')?(H.classList.contains('tab-col')?'col':'stage'):'';if(k+tabNow!==sig){sig=k+tabNow;tb.innerHTML=navHTML()+tabsHTML();tb.querySelectorAll('[data-nav]').forEach(b=>b.classList.toggle('on',b.dataset.nav===tabNow));tb.querySelectorAll('[data-bk]').forEach(b=>b.classList.toggle('on',b.dataset.bk===on));fitTabs()}
    const ht=document.getElementById('hTitle');if(ht){const bn=bookName();if(ht.dataset.book!==bn)ht.dataset.book=bn}
    if(on){try{localStorage.setItem('bk.last',on)}catch(_){}}
  }

  // ======== 版面：目錄頁、章節頁、詳情 ========
  const pg=id=>document.getElementById(id);
  const CN=n=>T('第 {n} 章',{n});
  // --- 目錄頁（收藏分頁）---
  const toc=E('div',{id:'bkToc','data-i18n-skip':''});
  function paintToc(){
    const home=pg('pHome');if(!home)return;if(!toc.isConnected){const sb=pg('seriesBlock');sb?sb.parentNode.insertBefore(toc,sb):home.prepend(toc)}
    const L=ser();let n=0;try{n=items.filter(i=>!i.want&&!i.ghost&&!i.ex).length}catch(_){}
    const f=L.filter(full).length;
    toc.innerHTML=`<div class="k">CONTENTS</div><h1>${T('目　錄')}</h1><div class="sub">${T('共 {n} 件收藏・{c} 章',{n,c:L.length})}${f?T(' · 集滿 {f} 章',{f}):''}</div><div class="rule"></div>
      ${L.map((x,k)=>{let q={n:0,t:0};try{q=prog(x)}catch(_){}return `<button type="button" class="row" data-toc="${es(x.id)}"><i style="background:${es(colr(x.id))}"></i><span class="t"><small>${CN(k+1)}</small><b>${es(x.name)}</b></span><span class="dots"></span><span class="cnt">${q.t?`${q.n} / ${q.t}`:q.n}</span>${full(x)?`<span class="seal">${T('滿')}</span>`:'<span class="seal no"></span>'}</button>`}).join('')}
      <button type="button" class="row add" data-tocadd><i></i><span class="t"><b>＋ ${T('開新的一章')}</b></span></button>`;
  }
  toc.addEventListener('click',e=>{const r=e.target.closest('[data-toc]');if(r){goSer(r.dataset.toc);return}if(e.target.closest('[data-tocadd]'))pg('bNewSeries')?.click()});

  // --- 章節頁（系列頁）---
  const ch=E('div',{id:'bkCh','data-i18n-skip':''});
  function paintCh(){
    const sp=pg('pSeries');if(!sp||!sp.classList.contains('on'))return;
    if(!ch.isConnected)sp.insertBefore(ch,sp.querySelector('.sp-chips'));
    const id=typeof spS!=='undefined'?spS:null,L=ser(),k=L.findIndex(x=>x.id===id),x=L[k];if(!x)return;
    let q={n:0,t:0,p:0};try{q=prog(x)}catch(_){}
    const slots=[...document.querySelectorAll('#alb .slot')].map((s,j)=>{
      const im=s.querySelector('.sc-c>i'),bgI=im?im.style.backgroundImage:'',no=s.querySelector('.no')?.textContent||'',nm=s.querySelector(':scope>b')?.textContent||'';
      const isFull=s.classList.contains('full'),want=s.classList.contains('want'),txt=s.classList.contains('txt');
      return {j,bgI,no,nm,isFull,want,txt,dup:s.querySelector('.bdg')?.textContent||''}});
    const miss=q.t?Math.max(0,q.t-q.n):0;
    ch.style.setProperty('--c',colr(x.id));
    ch.innerHTML=`<div class="bar"><button type="button" class="lnk" data-chback>‹ ${T('目錄')}</button><span class="sp"></span>${x.ex?'':`<button type="button" class="ic" data-chedit aria-label="${T('編輯系列')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg></button>`}<button type="button" class="ic" data-chshare aria-label="${T('製作分享卡')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 8l5-5 5 5M5 14v6h14v-6"/></svg></button></div>
      <div class="hd"><i class="tape"></i><small>${CN(k+1)}</small><h1>${es(x.name)}</h1>
      <div class="pr">${q.t?T('已收 {n} / {t} 件',{n:q.n,t:q.t}):T('已收 {n} 件',{n:q.n})}${full(x)?`<span class="gseal" title="${T('集滿')}"><b>${T('集滿')}</b></span>`:(q.t?`<span class="pb"><i style="width:${Math.round(q.p*100)}%"></i></span>`:'')}</div></div>
      <div class="gr">${slots.map(s=>s.isFull?`<button type="button" class="it${s.want?' want':''}" data-slot="${s.j}"><span class="ph"${s.bgI?` style="background-image:${s.bgI.replace(/"/g,"'")}"`:''}>${s.txt&&!s.bgI?`<em>${es(s.nm)}</em>`:''}</span><b>${es(s.nm)}</b>${s.dup?`<span class="dp">${es(s.dup)}</span>`:''}${s.want?`<span class="wt">${T('想要')}</span>`:''}<i class="c1"></i><i class="c2"></i><i class="c3"></i><i class="c4"></i></button>`
        :`<button type="button" class="em" data-slot="${s.j}"><svg viewBox="0 0 70 66" aria-hidden="true"><path d="M12 52 C10 36 20 26 34 28 C40 16 54 14 58 26 C62 36 54 42 48 42 L50 58 L42 58 L40 48 L28 50 L26 58 L18 58 Z"/></svg><span>${es(s.no.replace(/^No\./i,'No.')||'')}</span></button>`).join('')}</div>
      <div class="ft"><div class="note">${miss?T('還差 {n} 件！',{n:miss}):(q.t?T('這章集滿了！'):T('貼上你的收藏吧'))}</div><div class="pn">${CN(k+1)}</div>${x.ex?'':`<button type="button" class="wax" data-chadd><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>${T('貼上')}</button>`}</div>
      `;
  }
  ch.addEventListener('click',e=>{
    const sl=e.target.closest('[data-slot]');if(sl){const o=document.querySelectorAll('#alb .slot')[+sl.dataset.slot];if(o){const sc=o.querySelector('.sc-c');(sc||o).click()}return}
    if(e.target.closest('[data-chback]')){pg('spBack')?.click();return}
    if(e.target.closest('[data-chedit]')){pg('spEdit')?.click();return}
    if(e.target.closest('[data-chshare]')){pg('spShare')?.click();return}
    if(e.target.closest('[data-chadd]')){const a=pg('spAdd');if(a)a.click()}
  });
  const albObs=new MutationObserver(()=>paintCh());
  function hookAlb(){const a=pg('alb');if(a&&!a.__bk){a.__bk=1;albObs.observe(a,{childList:true,subtree:true,attributes:true,attributeFilter:['class','style']})}}

  // --- 詳情：書籤顏色、便條 ---
  new MutationObserver(()=>{const d=pg('dDet');if(!d||!d.open)return;let it=null;try{it=detIt}catch(_){}if(!it||d.__it===it)return;d.__it=it;
    d.style.setProperty('--c',colr(it.seriesId));
    let n=d.querySelector('.bk-note');if(!n){n=E('div',{class:'bk-note','data-i18n-skip':''});d.querySelector('.det-rows')?.after(n)}
    n.textContent=it.note||'';n.hidden=!it.note;
    const bb=d.querySelector('.det-top [data-close]');if(bb){const sr=ser().find(x=>x.id===it.seriesId);bb.dataset.ser=sr?sr.name:''}
  }).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});

  // --- 收藏分頁以外的導覽：目錄／展覽 兩張固定標籤 ---


  // --- 設定：版權頁頁尾 ---
  function addColo(){const st=pg('pSet');if(!st||pg('bkColo'))return;const n=(()=>{try{return (prof().name||'').trim()}catch(_){return ''}})();
    const v=(document.body.innerText.match(/r1\d\d/)||[''])[0];
    const c=E('div',{id:'bkColo',class:'bk-colo','data-i18n-skip':''},`<div>${T('收尬意 ShouGaYi')}<br>${T('開發者')} FOX loop<br>${T('第 1 版')}${v?'・'+v:''}</div><div class="stamp">${es((n||T('我的')).slice(0,4))}<br>${T('藏書')}</div>`);
    st.appendChild(c)}
  // --- 登入：空白壓印位＋名牌 ---
  function addGate(){const g=document.querySelector('#gate .gate-in');if(!g||g.querySelector('.bk-gslot'))return;
    const slot=E('div',{class:'bk-gslot','data-i18n-skip':''},`<div>${T('這裡會壓上<br>你的吉祥物')}</div>`);
    g.insertBefore(slot,g.querySelector('button'));g.setAttribute('data-bkt',T('一本新的收藏冊'));
    const gb=pg('gateGuest');if(gb&&!gb.__bk)gb.__bk=1,gb.addEventListener('click',()=>{try{sessionStorage.setItem('bk.ask','1')}catch(_){}},true);
    const go=pg('gateGo');if(go&&!go.__bk)go.__bk=1,go.addEventListener('click',()=>{try{sessionStorage.setItem('bk.ask','g')}catch(_){}},true)}
  // --- 第二步：替冊子寫名字（遊客＝馬上問；Google＝等第一次同步完，雲端沒有名字才問）---
  const LS=k=>{try{return localStorage.getItem(k)}catch(_){return null}};
  function gaName(){try{return JSON.parse(LS('cv.ga')||'{}').name||''}catch(_){return ''}}
  function nameStep(){if(pg('bkName')||LS('bk.named'))return;const gt=pg('gate');if(gt&&!gt.hidden)return;
    let has='';try{has=(prof().name||'').trim()}catch(_){}
    // 只在這次是從登入頁進來的才問（舊使用者直接打開不打擾）
    let ask='';try{ask=sessionStorage.getItem('bk.ask')||''}catch(_){}const guest=ask==='1',ga=ask==='g'&&!!LS('cv.ga');
    if(!guest&&!ga)return;
    if(ga&&!LS('cv.synced'))return; // 還在同步，等資料回來
    if(has){try{localStorage.setItem('bk.named','1');sessionStorage.removeItem('bk.ask')}catch(_){}return}
    const d=E('div',{id:'bkName',class:'bk-name','data-i18n-skip':''},`<div class="bk-nb"><div class="k">◆ ${T('第二步')} ◆</div><h2>${T('替你的收藏冊寫上名字')}</h2>
      <div class="bk-plate"><label for="bkOwner">${T('這本冊子屬於')}</label><input id="bkOwner" maxlength="20" placeholder="${T('寫上你的名字')}" autocomplete="nickname"></div>
      <p class="bk-pv">${T('封面會寫成：')}<b id="bkNPv"></b></p>
      <button type="button" class="ok">${T('寫好了')}</button><button type="button" class="skip">${T('略過，先叫「我的收藏冊」')}</button>
      <p class="tip">${T('之後可以在設定裡改')}</p></div>`);
    document.body.appendChild(d);const inp=d.querySelector('input'),pv=d.querySelector('#bkNPv');inp.value=ga?gaName():'';
    const paint=()=>{const v=inp.value.trim();pv.textContent=v?T('{n}的收藏冊',{n:v}):T('我的收藏冊')};paint();inp.addEventListener('input',paint);
    const done=save=>{const v=inp.value.trim(),f=pg('pfName');if(save&&v&&f){f.value=v;f.dispatchEvent(new Event('change',{bubbles:true}))}
      try{localStorage.setItem('bk.named','1');sessionStorage.removeItem('bk.ask')}catch(_){}d.classList.add('out');setTimeout(()=>d.remove(),300);
      const c=pg('bkCover');if(c&&typeof paintCover==='function')paintCover()};
    d.querySelector('.ok').onclick=()=>done(true);d.querySelector('.skip').onclick=()=>done(false);
    inp.addEventListener('keydown',e=>{if(e.key==='Enter')done(true)});setTimeout(()=>inp.focus(),350)}

  // ---- 啟動：等主程式載好 ----
  let shown=false,lastLG=LG();
  // 切換語言：重畫所有收藏冊元件
  function relang(){sig='';toc.__s='';pg('bkColo')?.remove();document.querySelector('.bk-snd')?.remove();document.querySelector('#gate .bk-gslot')?.remove();
    tb.setAttribute('aria-label',T('系列標籤'));rb.setAttribute('aria-label',T('闔上收藏冊，回到封面'));rb.firstElementChild.textContent=T('闔上');
    if(!cv.hidden)paintCover();paintToc();if(pg('pSeries')?.classList.contains('on'))paintCh()}
  const tick=()=>{
    const ok=typeof BOOTED==='undefined'||BOOTED;
    if(!ok)return;
    if(LG()!==lastLG){lastLG=LG();relang()}
    paintTabs();addSndRow();addColo();addGate();nameStep();hookAlb();const ts=JSON.stringify(ser().map(x=>[x.id,x.name,col(x.id),full(x)]));if(ts!==toc.__s){toc.__s=ts;paintToc()}if(!toc.isConnected)paintToc();if(pg('pSeries')?.classList.contains('on')&&!ch.isConnected)paintCh();
    if(!shown&&!H.classList.contains('gated')){shown=true;let s=null;try{s=sessionStorage.getItem('bk.open')}catch(_){}if(!s&&!/[#&]share=/.test(location.hash))showCover()}
  };
  document.addEventListener('click',e=>{if(e.target.closest('#langSeg [data-l]'))setTimeout(tick,50)});
  setInterval(tick,700);setTimeout(tick,300);setTimeout(addGate,200);
})();
