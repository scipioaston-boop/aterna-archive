(() => {
  'use strict';
  const stage = document.querySelector('.planet-wrap');
  if (!stage) return;
  const canvas = stage.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const pick = document.querySelector('#node-select');
  const globe = document.querySelector('.globe-view');
  const flat = document.querySelector('.flat-view');
  const switches = [...document.querySelectorAll('.atlas-switch button')];
  function setView(isGlobe) {
    globe.hidden = !isGlobe;
    flat.hidden = isGlobe;
    switches.forEach((button, index) => button.setAttribute('aria-pressed', String(isGlobe === (index === 0))));
    if (isGlobe && ctx) center(pick.value, false);
  }
  switches.forEach((button, index) => button.onclick = () => setView(index === 0));
  if (!ctx) { setView(false); switches[0].disabled = true; return; }

  // Layout coordinates for this illustrated globe only, independent of fictional time zones.
  const places = {
    olympus:[19,39], romilus:[62,29], lablan:[-4,51], lumin:[-18,18],
    helsyn:[54,-12], serane:[16,-20], yanxun:[72,-21], colonia:[-77,10],
    aperta:[-40,7], porto:[-29,4], luohuai:[65,-27], fengjing:[83,-26], calyne:[22,-41]
  };
  const central = [[-30,6],[-26,15],[-19,20],[-22,29],[-16,36],[-22,43],[-16,53],[-18,59],[-7,64],[3,63],[8,69],[21,67],[29,73],[39,70],[49,74],[58,67],[70,65],[73,59],[82,60],[90,54],[97,54],[104,48],[115,47],[122,36],[119,29],[126,20],[116,15],[111,9],[114,0],[108,-9],[104,-8],[99,-19],[101,-25],[88,-33],[80,-31],[76,-36],[70,-30],[64,-33],[55,-28],[52,-35],[44,-37],[41,-42],[28,-40],[20,-35],[9,-38],[0,-36],[-7,-29],[-16,-31],[-20,-24],[-18,-14],[-25,-10],[-22,-4],[-31,2]];
  const western = [[-43,8],[-41,17],[-35,25],[-39,33],[-36,43],[-43,46],[-42,55],[-51,63],[-61,64],[-67,70],[-78,71],[-81,63],[-93,62],[-99,53],[-95,45],[-104,38],[-107,26],[-101,20],[-105,9],[-97,4],[-98,-9],[-91,-12],[-88,-23],[-81,-24],[-76,-38],[-68,-43],[-66,-52],[-60,-55],[-53,-45],[-55,-35],[-49,-27],[-52,-19],[-44,-14],[-47,-8],[-40,-3],[-38,3]];
  const rad = Math.PI / 180;
  const W = 1440, H = 720;
  const tex = document.createElement('canvas');
  tex.width=W; tex.height=H;
  const t = tex.getContext('2d');
  const point = ([lon,lat]) => [(lon+180)*W/360,(90-lat)*H/180];
  function path(points, close=false) {
    t.beginPath();
    points.map(point).forEach(([x,y], i) => i ? t.lineTo(x,y) : t.moveTo(x,y));
    if(close) t.closePath();
  }
  let seed=73;
  function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;}
  function coastline(points) {
    const coast=[];
    points.forEach(([x,y],i)=>{
      const [u,v]=points[(i+1)%points.length], steps=Math.ceil(Math.hypot(u-x,v-y)*2);
      for(let j=0;j<steps;j++){
        const f=j/steps, d=(random()-.5)*1.5;
        coast.push([x+(u-x)*f+(j?d:0),y+(v-y)*f+(j?(random()-.5)*1.1:0)]);
      }
    });
    return coast;
  }
  t.fillStyle='#2e6278'; t.fillRect(0,0,W,H);
  const terrain=document.createElement('canvas');
  terrain.width=W;terrain.height=H;
  const ink=terrain.getContext('2d'),reliefMap=ink.createImageData(W,H);
  const shades=[[187,190,170],[169,183,167],[160,181,167],[140,175,170],[128,166,163]];
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const height=Math.sin(x*.024+y*.015+Math.sin(y*.038)*1.4)+
      .64*Math.sin(x*.053-y*.041)+.27*Math.cos(x*.112+y*.064);
    const shade=shades[height>1.25?0:height>.72?1:height>.15?2:height>-.65?3:4];
    const i=(y*W+x)*4,grain=5*(random()-.5);
    for(let c=0;c<3;c++)reliefMap.data[i+c]=shade[c]+grain;
    reliefMap.data[i+3]=255;
  }
  ink.putImageData(reliefMap,0,0);
  for (const coast of [coastline(central),coastline(western)]) {
    path(coast,true); t.lineJoin='round';
    for(const [width, color] of [[19,'#366e80'],[9,'#478397'],[3,'#8cb6b7']]){
      t.strokeStyle=color;t.lineWidth=width;t.stroke();
    }
    t.fillStyle='#8eafaa';t.fill();t.save();t.clip();
    t.drawImage(terrain,0,0);
    t.restore();
  }
  for(const river of [[[30,32],[33,23],[42,20],[46,12],[57,6],[63,-3],[65,-12],[73,-21],[81,-31]],[[73,-21],[78,-23],[88,-30]],[[73,-21],[70,-27],[75,-31]],[[-10,22],[-15,18],[-14,11],[-22,9],[-29,5]]]){
    path(river);t.lineWidth=1.7;t.strokeStyle='#477b87';t.stroke();
  }
  t.strokeStyle='#d8f1ec40';t.lineWidth=.8;
  for(let i=-180;i<180;i+=15){path([[i,90],[i,-90]]);t.stroke();}
  for(let i=-75;i<=75;i+=15){path([[-180,i],[180,i]]);t.stroke();}
  const pixels=t.getImageData(0,0,W,H).data;

  let yaw=12, pitch=17, active=pick.value, frame=0, flight=0;
  const preference=matchMedia('(prefers-reduced-motion: reduce)');
  const markers=stage.querySelector('.markers'), arc=stage.querySelector('path');
  const nodes=window.SITE_DATA.nodes.filter(n=>places[n.id]).map(n=>{
    const button=document.createElement('button');
    button.type='button'; button.className='pin '+(['aperta','porto','luohuai','fengjing'].includes(n.id)?'city':n.id==='calyne'?'orbit':'');
    button.dataset.id=n.id;button.setAttribute('aria-label','查看'+n.cn);
    const label=document.createElement('span');label.textContent=n.cn;button.append(label);markers.append(button);
    button.onclick=()=>{if(performance.now()<suppressClick)return;pick.value=n.id;pick.dispatchEvent(new Event('change',{bubbles:true}));};
    return {...n,button};
  });
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  function project(lon,lat,alt=1){
    const a=(lon-yaw)*rad,b=lat*rad,c=pitch*rad;
    const x=Math.cos(b)*Math.sin(a), front=Math.cos(b)*Math.cos(a);
    return [alt*x,alt*(Math.sin(b)*Math.cos(c)-front*Math.sin(c)),alt*(Math.sin(b)*Math.sin(c)+front*Math.cos(c))];
  }
  // Cache the inverse orthographic projection; changing longitude only offsets the texture.
  let cacheTilt, cacheSize, texIndex, light, image, surface;
  function draw(){
    frame=0;
    if(globe.hidden||!stage.clientWidth)return;
    const size=Math.max(160,Math.min(630,Math.round(stage.clientWidth*Math.min(1.45,devicePixelRatio))));
    if(cacheSize!==size){
      canvas.width=canvas.height=size;image=ctx.createImageData(size,size);
      texIndex=new Int32Array(size*size);light=new Float32Array(size*size);surface=[];
      for(let y=0;y<size;y++)for(let x=0;x<size;x++){
        const a=(2*x+1)/size-1,b=1-(2*y+1)/size,s=1-a*a-b*b;
        if(s<=0)continue;
        const z=Math.sqrt(s),i=y*size+x;
        surface.push(i);light[i]=.67+.32*Math.max(0,-.47*a+.41*b+.77*z)+.10*(1-z)**4;
        image.data[i*4+3]=Math.min(255,Math.round(s*size*100));
      }
      cacheSize=size;cacheTilt=undefined;
    }
    if(cacheTilt!==pitch){
      const sn=Math.sin(pitch*rad),cs=Math.cos(pitch*rad);
      for(const i of surface){
        const x=(2*(i%size)+1)/size-1,y=1-(2*Math.floor(i/size)+1)/size;
        const z=Math.sqrt(Math.max(0,1-x*x-y*y));
        const col=Math.floor((Math.atan2(x,z*cs-y*sn)/(2*Math.PI)+.5)*W)%W;
        const row=clamp(Math.floor((.5-Math.asin(clamp(y*cs+z*sn,-1,1))/Math.PI)*H),0,H-1);
        texIndex[i]=row*W+col;
      }
      cacheTilt=pitch;
    }
    const shift=((Math.round(yaw*W/360)%W)+W)%W,out=image.data;
    for(const i of surface){
      const src=texIndex[i],j=(src+shift-(src%W+shift>=W?W:0))*4,d=i*4,v=light[i];
      out[d]=pixels[j]*v;out[d+1]=pixels[j+1]*v;out[d+2]=pixels[j+2]*v;
    }
    ctx.putImageData(image,0,0);
    for(const {id,button} of nodes){
      const p=project(...places[id],id==='calyne'?1.12:1);
      button.hidden=p[2]<.035;
      button.style.left=(50+50*p[0])+'%';button.style.top=(50-50*p[1])+'%';
      button.setAttribute('aria-pressed',String(id===active));
    }
    let d='',visible=false;
    for(let i=-26;i<=67;i+=1){
      const p=project(i,-41+(i-22)*.09,1.12);
      if(p[2]<0){visible=false;continue;}
      d+=(visible?'L':'M')+(50+50*p[0]).toFixed(2)+' '+(50-50*p[1]).toFixed(2);visible=true;
    }
    arc.setAttribute('d',d);
  }
  function render(){if(!frame)frame=requestAnimationFrame(draw);}
  function center(id,animate=true){
    if(!places[id])return;
    active=id;
    cancelAnimationFrame(flight);
    if(globe.hidden)return;
    const [lon,lat]=places[id],start=yaw,startPitch=pitch,turn=((lon-yaw)%360+540)%360-180;
    if(!animate||preference.matches){yaw=lon;pitch=lat;render();return;}
    const time=performance.now();
    function step(now){
      const f=1-(1-Math.min(1,(now-time)/370))**3;
      yaw=start+turn*f;pitch=startPitch+(lat-startPitch)*f;render();
      if(f<1)flight=requestAnimationFrame(step);
    }
    flight=requestAnimationFrame(step);
  }
  let drag=null,suppressClick=0;
  stage.addEventListener('pointerdown',e=>{
    if(e.button!==0||drag)return;
    cancelAnimationFrame(flight);
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,yaw,pitch,moved:false};
  });
  stage.addEventListener('pointermove',e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!drag.moved&&Math.hypot(dx,dy)<4)return;
    if(!drag.moved){stage.setPointerCapture(e.pointerId);drag.moved=true;stage.classList.add('dragging');}
    const scale=140/stage.clientWidth;
    yaw=drag.yaw-dx*scale;pitch=clamp(drag.pitch+dy*scale,-85,85);render();
  });
  function finish(e){if(drag&&drag.id===e.pointerId){if(drag.moved)suppressClick=performance.now()+160;drag=null;stage.classList.remove('dragging');}}
  window.addEventListener('pointerup',finish);window.addEventListener('pointercancel',finish);
  stage.addEventListener('keydown',e=>{
    const moves={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,9],ArrowDown:[0,-9]};
    if(!moves[e.key])return;e.preventDefault();cancelAnimationFrame(flight);
    yaw+=moves[e.key][0];pitch=clamp(pitch+moves[e.key][1],-85,85);render();
  });
  pick.addEventListener('change',()=>center(pick.value));
  document.querySelector('.locate').onclick=()=>center(pick.value);
  document.querySelector('.read-detail').onclick=()=>{
    const detail=document.querySelector('#node-detail');
    detail.focus({preventScroll:true});
    detail.scrollIntoView({block:'start',behavior:preference.matches?'instant':'smooth'});
  };
  window.addEventListener('hashchange',()=>center(pick.value));
  new ResizeObserver(render).observe(stage);
  preference.addEventListener('change',()=>{if(preference.matches)center(pick.value,false);});
  if(location.hash)center(pick.value,false);else render();
})();
