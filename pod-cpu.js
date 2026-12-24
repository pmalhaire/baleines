import './vendor/three-r117/three.min.js';
// Sans WebGL, le moteur logiciel de l’Atlas calcule les poses de nage
// des GLB V7. Les huit trajectoires restent indépendantes.
import './whaleState.js';
const surface = document.getElementById('podCanvas');
const ctx = surface.getContext('2d');
const keys = ['hump','blue','hump','fin','hump','gray','bow','hump'];
const models = new Map();
const pod = keys.map((key,i) => ({
  key, length: [0.36,0.46,0.35,0.42,0.35,0.38,0.39,0.34][i],
  state: WhaleState.createState(i,{x:(i%4-1.5)*.51,y:i<4?.47:-.47},0,
    {heading:i*2.4,speed:.09+.012*(i%4),bodyLength:.36}),
  flash: -10
}));
export const loadedScene = Promise.all([...new Set(keys)].map(async key => {
  const m = parseGLB(await bytes({key}));
  const img = await createImageBitmap(new Blob([m.jpg],{type:'image/jpeg'}));
  const c = document.createElement('canvas');
  const g = c.getContext('2d');
  const tw=c.width=img.width, th=c.height=img.height;
  g.drawImage(img,0,0);
  img.close();
  m.img={tw,th,bytes:g.getImageData(0,0,tw,th).data};
  models.set(key,{m,frames:new Map()});
}));

function sprite(key,k) {
  const {m,frames} = models.get(key);
  if (!frames.has(k)) {
    const c=document.createElement('canvas');
    const w=c.width=240,h=c.height=168;
    const r=pose(m,mat(Math.PI/2,0,0),k/20,1);
    c.getContext('2d').putImageData(new ImageData(raster(m,r.skin,w,h,220/m.len,w/2,h/2),w,h),0,0);
    frames.set(k,c);
  }
  return frames.get(k);
}

let frame, last=0;
function draw(ms) {
  frame=requestAnimationFrame(draw);
  if (ms-last<32) return;
  const now=ms/1000, dt=Math.min(.08,(ms-last)/1000);
  last=ms;
  const w=surface.clientWidth,h=surface.clientHeight;
  if (!w || !h) return;
  const d=Math.min(devicePixelRatio,2);
  if (surface.width!==Math.round(w*d)||surface.height!==Math.round(h*d)) {
    surface.width=Math.round(w*d);
    surface.height=Math.round(h*d);
  }
  ctx.setTransform(d,0,0,d,w*d/2,h*d/2);
  ctx.clearRect(-w/2,-h/2,w,h);
  const unit=Math.min(w,h)/2, x=w/2/unit-.22,y=h/2/unit-.22;
  const area=[{x:-x,y:-y},{x,y:-y},{x,y},{x:-x,y}];
  WhaleState.step(pod.map(p=>p.state),now,dt,area);
  pod.forEach((p,i)=>{
    const a=WhaleState.updatePose(p.state,now,55);
    p.x=a.x*unit;p.y=-a.y*unit;
    const size=p.length*unit*(1+Math.max(0,a.z)*2);
    ctx.save();
    ctx.translate(p.x,p.y);
    const age=now-p.flash;
    if(age<1.6){
      ctx.strokeStyle=sampler.colors[i];
      ctx.globalAlpha=1-age/1.6;
      ctx.beginPath();ctx.arc(0,0,size*(.18+age*.5),0,Math.PI*2);ctx.stroke();
      ctx.globalAlpha=1;
      ctx.shadowColor=sampler.colors[i];ctx.shadowBlur=15;
    }
    ctx.rotate(Math.PI-a.heading);
    const image=sprite(p.key,Math.floor((now*.64+i*.21)%1*20));
    ctx.drawImage(image,-size/2,-size*.35,size,size*.7);
    ctx.restore();
  });
}
surface.addEventListener('click',e=>{
  const rect=surface.getBoundingClientRect();
  const distances=pod.map(p=>Math.hypot(e.clientX-rect.left-rect.width/2-p.x,e.clientY-rect.top-rect.height/2-p.y));
  const index=distances.indexOf(Math.min(...distances));
  if(index>=0) surface.dispatchEvent(new CustomEvent('whaletap',{detail:index}));
});
export function jump(i) {
  const p=pod[i];
  p.flash=performance.now()/1000;
  WhaleState.startJump(p.state,p.flash);
}
export function show(visible) {
  cancelAnimationFrame(frame);
  if(visible) frame=requestAnimationFrame(draw);
}
