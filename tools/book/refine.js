;(function(){
  const H=document.documentElement;if(!H.classList.contains('book'))return;
  const LG=()=>{try{return LANG}catch(_){return 'zh-TW'}};
  const D={'收藏檔案':['收藏档案','CASE FILE'],'本章展示':['本章展示','Featured'],'上一件':['上一件','Previous'],'下一件':['下一件','Next'],'查看這件收藏':['查看这件收藏','Open this item'],'編輯':['编辑','Edit'],'全螢幕':['全屏','Full screen'],'AR':['AR','AR'],'收尬意':['收尬意','ShouGaYi'],'你的 3D 收藏冊':['你的 3D 收藏册','Your 3D collection book'],'已收 {n} / {t} 件':['已收 {n} / {t} 件','{n} of {t} collected'],'共 {n} 件':['共 {n} 件','{n} items'],'已收':['已收','GOT'],'還有 {n} 件':['还有 {n} 件','+{n} more'],'這是範例收藏，不能編輯。新增你自己的收藏就可以編輯囉。':['这是示例收藏，不能编辑。新增你自己的收藏就可以编辑了。','This is a sample item and can’t be edited. Add your own item to edit it.']};
  const T=(k,v)=>{const l=LG(),d=D[k];let r=l==='en'?(d?d[1]:k):l==='zh-CN'?(d?d[0]:k):k;if(v)r=r.replace(/\{(\w+)\}/g,(m,n)=>n in v?v[n]:m);return r};
  const pg=id=>document.getElementById(id);
  // 詳情檔案夾：夾頁標籤寫編號、抬頭寫「收藏檔案」
  setInterval(()=>{const d=pg('dDet');if(!d||!d.open)return;let it=null;try{it=detIt}catch(_){}const no=it?.slot?'No.'+String(it.slot).padStart(2,'0'):'No.—';if(d.dataset.no!==no)d.dataset.no=no;const h=d.querySelector('.det-top h3');if(h&&h.textContent!==T('收藏檔案')){h.setAttribute('data-i18n-skip','');h.textContent=T('收藏檔案')}
    {const eb=pg('detEdit');if(eb){let n=d.querySelector('.bk-exn');if(!n){n=document.createElement('p');n.className='bk-exn';n.setAttribute('data-i18n-skip','');eb.parentElement.before(n)}const sh=!!(it&&(it.ex||it.demo));n.hidden=!sh;const tx=T('這是範例收藏，不能編輯。新增你自己的收藏就可以編輯囉。');if(sh&&n.textContent!==tx)n.textContent=tx}}},250);
  // 展覽併進章節：沒有展覽頁，停在展覽時改回目錄
  const fixStage=()=>{if(pg('pHome')?.classList.contains('on')&&!H.classList.contains('tab-col')){try{setTab('col')}catch(_){}}};
  // ---- 章節開頭 3D 展示 ----
  const hero=document.createElement('div');hero.id='bkHero';hero.hidden=true;hero.setAttribute('data-i18n-skip','');
  hero.innerHTML='<p class="k"></p><div class="fr"><div class="hv"></div></div><div class="cap"><button type="button" class="ar" data-d="-1">‹</button><button type="button" class="nm"><b></b><small></small></button><button type="button" class="ar" data-d="1">›</button></div><div class="hq"><button type="button" data-t="edit"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1-4.5L16 4.5a2 2 0 0 1 3 3L8 18.5z"/><path d="M14.5 6l3 3M4 20l4.5-1.5"/></svg><span></span></button><button type="button" data-t="full"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg><span></span></button><button type="button" data-t="ar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 7.5v9L12 21l8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/></svg><span>AR</span></button></div>';
  let list=[],idx=0,curSer=null,shown=null;
  // ---- HD-2D 微縮展台：像素立牌站在小草地上，景深＋泛光＋光點 ----
  const HD={r:null,live:false,ready:null,stand:null};
  async function hdInit(){if(HD.ready)return HD.ready;return HD.ready=(async()=>{
    const host=hero.querySelector('.hv');let r;try{r=new THREE.WebGLRenderer({antialias:true,alpha:false})}catch(e){return null}
    r.setPixelRatio(Math.min(devicePixelRatio,2));r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=.95;r.outputColorSpace=THREE.SRGBColorSpace;
    host.prepend(r.domElement);
    const sc=new THREE.Scene();sc.background=new THREE.Color(0x2a1b10);sc.fog=new THREE.Fog(0x2a1b10,7,14);
    const cam=new THREE.PerspectiveCamera(30,4/3,.1,50);cam.position.set(0,2.5,6.6);
    const ctl=new OrbitControls(cam,r.domElement);Object.assign(ctl,{enableDamping:true,enablePan:false,enableZoom:false,minPolarAngle:.9,maxPolarAngle:1.3,enableRotate:false,autoRotate:false});
    const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;let yaw=0,drag=null;r.domElement.style.touchAction='pan-y';
    r.domElement.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:yaw}});addEventListener('pointermove',e=>{if(drag)yaw=drag.y+(e.clientX-drag.x)*.012});addEventListener('pointerup',()=>{drag=null});addEventListener('pointercancel',()=>{drag=null});ctl.target.set(0,.7,0);
    sc.add(new THREE.HemisphereLight(0xffe7c2,0x3a2414,.8));
    const sun=new THREE.DirectionalLight(0xffd59a,1.6);sun.position.set(3.5,6,2.5);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-3,right:3,top:3,bottom:-3,near:1,far:20});sun.shadow.bias=-.0008;sc.add(sun);
    const rim=new THREE.DirectionalLight(0x9fc4ff,.6);rim.position.set(-4,3,-4);sc.add(rim);
    const M=c=>new THREE.MeshStandardMaterial({color:c,roughness:.9});
    const base=new THREE.Mesh(new THREE.CylinderGeometry(2.05,2.2,.5,48),new THREE.MeshStandardMaterial({color:0x7a4a2a,roughness:.7}));base.position.y=-.25;base.receiveShadow=true;sc.add(base);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(2.07,.035,8,64),new THREE.MeshStandardMaterial({color:0xd8b060,metalness:.8,roughness:.3}));ring.rotation.x=Math.PI/2;sc.add(ring);
    const tile=new THREE.BoxGeometry(.25,.12,.25),gm=[0x5d9a3c,0x6aa845,0x4f8a34,0x78b552].map(M),pm=[0xa98352,0x9c784a].map(M);
    for(let x=-8;x<=8;x++)for(let z=-8;z<=8;z++){const px=x*.25,pz=z*.25;if(Math.hypot(px,pz)>1.9)continue;const path=Math.abs(px+pz*.35)<.28&&pz>-.2;
      const b=new THREE.Mesh(tile,path?pm[(x+z)&1]:gm[((x*7+z*13)%4+4)%4]);b.position.set(px,.06+(((x*31+z*17)%3+3)%3)*.012,pz);b.receiveShadow=true;sc.add(b)}
    const vox=(x,y,z,s,c)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(s,s,s),M(c));b.position.set(x,y,z);b.castShadow=true;b.receiveShadow=true;sc.add(b);return b};
    vox(1.1,.17,.8,.13,0x9b958a);vox(1.25,.15,.66,.09,0x85807a);vox(-1.3,.16,-.35,.11,0x9b958a);
    const tree=(x,z)=>{vox(x,.3,z,.14,0x6b4326);vox(x,.44,z,.14,0x6b4326);[[0,.66,0],[.16,.6,0],[-.16,.6,0],[0,.6,.16],[0,.6,-.16],[0,.82,0],[.12,.76,.1],[-.1,.76,-.1]].forEach(([a,b,c],i)=>vox(x+a,b,z+c,.18,[0x3f7d2e,0x4f9238,0x36702a][i%3]))};
    tree(-1.15,-.95);tree(1.3,-.55);
    const post=vox(-.95,.35,.85,.07,0x3a2a1e);post.scale.y=7;
    const lamp=new THREE.Mesh(new THREE.BoxGeometry(.15,.15,.15),new THREE.MeshStandardMaterial({color:0xffd27a,emissive:0xffb347,emissiveIntensity:1.1}));lamp.position.set(-.95,.66,.85);sc.add(lamp);
    const pl=new THREE.PointLight(0xffb357,1.5,3,1.6);pl.position.copy(lamp.position);sc.add(pl);
    const blob=new THREE.Mesh(new THREE.CircleGeometry(.5,32),new THREE.MeshBasicMaterial({color:0,transparent:true,opacity:.32,depthWrite:false}));blob.rotation.x=-Math.PI/2;blob.position.y=.135;sc.add(blob);
    const N=60,pos=new Float32Array(N*3),seed=[];for(let i=0;i<N;i++){const a=Math.random()*6.283,rr=.4+Math.random()*2.3;pos[i*3]=Math.cos(a)*rr;pos[i*3+1]=.3+Math.random()*2.2;pos[i*3+2]=Math.sin(a)*rr;seed.push(Math.random()*10)}
    const pgeo=new THREE.BufferGeometry();pgeo.setAttribute('position',new THREE.BufferAttribute(pos,3));
    const dc=document.createElement('canvas');dc.width=dc.height=32;{const g=dc.getContext('2d'),gr=g.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,240,200,1)');gr.addColorStop(.4,'rgba(255,200,120,.6)');gr.addColorStop(1,'rgba(255,180,80,0)');g.fillStyle=gr;g.fillRect(0,0,32,32)}
    sc.add(new THREE.Points(pgeo,new THREE.PointsMaterial({size:.08,map:new THREE.CanvasTexture(dc),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,color:0xffd79a})));
    const stand=new THREE.Group();sc.add(stand);
    let comp=null,bokeh=null;try{const [{EffectComposer},{RenderPass},{BokehPass},{UnrealBloomPass},{OutputPass}]=await Promise.all(['EffectComposer','RenderPass','BokehPass','UnrealBloomPass','OutputPass'].map(n=>import(`three/addons/postprocessing/${n}.js`)));
      comp=new EffectComposer(r);comp.addPass(new RenderPass(sc,cam));bokeh=new BokehPass(sc,cam,{focus:6.6,aperture:.004,maxblur:.012});comp.addPass(bokeh);comp.addPass(new UnrealBloomPass(new THREE.Vector2(256,256),.22,.4,.97));comp.addPass(new OutputPass())}catch(e){console.warn(e)}
    const size=()=>{const w=host.clientWidth||1,h=host.clientHeight||1;r.setSize(w,h,false);comp?.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()};new ResizeObserver(size).observe(host);size();
    const c0=new THREE.Clock(),tgt=new THREE.Vector3(0,.8,0),eu=new THREE.Euler();
    const loop=()=>{if(!HD.live)return;const t=c0.getElapsedTime(),dt=Math.min(.1,t-(HD.lt??t));HD.lt=t;ctl.update();if(!drag&&!RM)yaw+=dt*.6;stand.rotation.set(0,yaw,0);stand.position.y=Math.abs(Math.sin(t*2))*.05;
      const p=pgeo.attributes.position;for(let i=0;i<N;i++){p.array[i*3+1]+=.0025;if(p.array[i*3+1]>2.6)p.array[i*3+1]=.2;p.array[i*3]+=Math.sin(t+seed[i])*.0015}p.needsUpdate=true;
      if(bokeh)bokeh.uniforms.focus.value=cam.position.distanceTo(tgt);comp?comp.render():r.render(sc,cam);requestAnimationFrame(loop)};
    HD.r=r;HD.stand=stand;HD.start=()=>{if(!HD.live){HD.live=true;loop()}};return HD})()}
  async function hdSet(it){const h=await hdInit();if(!h)return;let o=null;
    try{o=await build({...it,px:it.px?.m?it.px:{m:2,l:3}})}catch(e){console.warn(e)}
    if(list[idx]!==it)return;
    while(h.stand.children.length){const c=h.stand.children[0];h.stand.remove(c);try{dispObj(c)}catch(_){}}
    if(!o)return;const g=new THREE.Group();g.add(o);
    g.updateMatrixWorld(true);const box=new THREE.Box3().setFromObject(g),sz=box.getSize(new THREE.Vector3()),ct=box.getCenter(new THREE.Vector3());
    const k=1.45/Math.max(sz.y,sz.x*.8,1e-6);o.position.sub(ct);g.scale.setScalar(k);g.position.y=.12+sz.y*k/2;
    g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=false}});h.stand.add(g)}
  const pool=sid=>{try{return items.filter(i=>i.seriesId===sid&&!i.want&&!i.ghost&&i.file&&i.kind!=='gs').sort((a,b)=>(a.slot||0)-(b.slot||0))}catch(_){return []}};
  async function show(){const it=list[idx];if(!it)return;
    hero.querySelector('.nm b').textContent=it.name||'';
    const parts=[];if(it.slot)parts.push('No.'+String(it.slot).padStart(2,'0'));if(it.date)parts.push(typeof fmtD==='function'?fmtD(it.date):it.date);const no=parts.join(' · ');
    hero.querySelector('.nm small').textContent=no;
    hero.querySelectorAll('.ar').forEach(b=>{b.disabled=list.length<2;b.setAttribute('aria-label',T(b.dataset.d==='1'?'下一件':'上一件'))});
    hero.querySelector('.nm').setAttribute('aria-label',T('查看這件收藏'));
    {const tb=k=>hero.querySelector('.hq [data-t="'+k+'"]');tb('edit').hidden=!!it.ex;tb('edit').querySelector('span').textContent=T('編輯');tb('full').querySelector('span').textContent=T('全螢幕');
     let ok=false;try{ok=arOK(it)}catch(_){}tb('ar').hidden=!ok;}
    const key=it.id+'|'+(it.upd||'');if(shown===key)return;shown=key;
    hdSet(it);(await hdInit())?.start?.()}
  hero.addEventListener('click',e=>{const a=e.target.closest('.ar');if(a&&list.length>1){idx=(idx+(+a.dataset.d)+list.length)%list.length;show();return}
    const tl=e.target.closest('.hq [data-t]');if(tl){const it=list[idx];if(!it)return;const k=tl.dataset.t;
      try{if(k==='edit')openItem(it);else if(k==='full')openFull(it);else arHome(it)}catch(err){console.warn(err)}return}
    if(e.target.closest('.nm')){const it=list[idx];if(it)try{openDet(it)}catch(_){}}});
  function place(){const sp=pg('pSeries'),on=sp?.classList.contains('on'),ch=pg('bkCh');
    if(!on||!ch){HD.live=false;return}
    const sid=typeof spS!=='undefined'?spS:null,L=pool(sid);
    if(sid!==curSer){curSer=sid;idx=0;shown=null;let c=null;try{c=cur.i}catch(_){}const k=L.findIndex(x=>x.id===c);if(k>=0)idx=k}
    list=L;if(idx>=L.length)idx=0;
    hero.querySelector('.k').textContent=T('本章展示');
    const hd=ch.querySelector('.hd');if(hd&&hd.nextElementSibling!==hero)hd.after(hero);
    hero.hidden=!L.length;if(!L.length){HD.live=false;return}
    if(HD.start&&!HD.live&&shown)HD.start();show()}
  // 詳情或全螢幕開著時暫停章節 3D，省電
  const busy=()=>!!document.querySelector('dialog[open]');
  setInterval(()=>{fixStage();if(busy()){HD.live=false;return}place()},500);
  let mo=null;const hook=()=>{const sp=pg('pSeries');if(sp&&!mo){mo=new MutationObserver(()=>{if(!hero.isConnected||hero.previousElementSibling?.className!=='hd')place()});mo.observe(sp,{childList:true,subtree:true})}};setInterval(hook,1000);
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
      x.fillStyle='#8a5a2b';x.fillRect(W/2-34,252,68,3);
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
      x.fillStyle=LINE;x.fillRect(L,266,R-L,3);if(q.t&&s.id!=='show'){x.fillStyle='#8a5a2b';x.fillRect(L,266,(R-L)*Math.min(1,q.n/q.t),3)}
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
      const th=d.got.slice(-5),n=th.length,ps=136,gap=(R-L-ps*5)/4;
      for(let k=0;k<n;k++){const it=th[k],cx=L+ps/2+k*(ps+gap),cy=1645;x.save();x.translate(cx,cy);x.rotate([-.04,.03,-.02,.04,-.03][k]);soft(x,10,4,.2);x.fillStyle='#fffdf7';x.fillRect(-ps/2-10,-ps/2-10,ps+20,ps+20);noSh(x);await photo(x,it,-ps/2,-ps/2,ps,ps);x.restore()}
      await footer(x,L,1764,R-L);
      return c0};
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
  }
  setInterval(()=>{if(!H.classList.contains('viewer'))return;const h=pg('hTitle');if(h&&h.dataset.vw!==T('收尬意'))h.dataset.vw=T('收尬意')},500);
  {const d=pg('dDet');if(d)d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()})}
})();
