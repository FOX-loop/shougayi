;(function(){
  const H=document.documentElement;if(!H.classList.contains('book'))return;
  const LG=()=>{try{return LANG}catch(_){return 'zh-TW'}};
  const D={'收藏檔案':['收藏档案','CASE FILE'],'本章展示':['本章展示','Featured'],'上一件':['上一件','Previous'],'下一件':['下一件','Next'],'查看這件收藏':['查看这件收藏','Open this item'],'編輯':['编辑','Edit'],'全螢幕':['全屏','Full screen'],'AR':['AR','AR'],'這是範例收藏，不能編輯。新增你自己的收藏就可以編輯囉。':['这是示例收藏，不能编辑。新增你自己的收藏就可以编辑了。','This is a sample item and can’t be edited. Add your own item to edit it.']};
  const T=k=>{const l=LG(),d=D[k];return l==='en'?(d?d[1]:k):l==='zh-CN'?(d?d[0]:k):k};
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
  {const d=pg('dDet');if(d)d.addEventListener('click',e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()})}
})();
