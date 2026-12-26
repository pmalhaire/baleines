(() => {
 const dialog=$('welcome'), guide=$('guide'), sea=$('dive'), c=sea.getContext('2d');
 const layer=document.createElement('canvas'), reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const key='baleines.intro', tau=2*Math.PI;
 let gpu,mesh,frame,start,last;
 const clamp=x=>Math.min(1,Math.max(0,x));
 const smooth=x=>clamp(x)**2*(3-2*clamp(x));
 const dots=Array.from({length:450},()=>[Math.random(),Math.random(),Math.random()]);
 function ocean(w,h,y,t){
  const grad=c.createLinearGradient(0,0,0,h);
  for(const [p,color] of [[0,'#1b5872'],[y/h-.001,'#a8e4e6'],[y/h,'#147790'],[.46,'#07364d'],[.78,'#041b2c'],[1,'#031320']])grad.addColorStop(p,color);
  c.fillStyle=grad;c.fillRect(0,0,w,h);
  const light=c.createRadialGradient(w*.32,y,0,w*.32,y,w*.55);
  light.addColorStop(0,'#fff4cdce');light.addColorStop(.38,'#87eadb35');light.addColorStop(1,'#81e4fa00');
  c.fillStyle=light;c.fillRect(0,0,w,h);
  const beam=c.createLinearGradient(0,y,0,h*.72);
  beam.addColorStop(0,'#b9fff822');beam.addColorStop(1,'#71edf000');
  c.fillStyle=beam;
  for(const [a,b] of dots.slice(0,28)){
   const x=a*w, drift=h*(.12+Math.sin(t*.5+a)*.04);
   c.beginPath();c.moveTo(x,y);c.lineTo(x+b*24,y);c.lineTo(x-drift+b*55,h*.72);c.lineTo(x-drift,h*.72);c.fill();
  }
  c.fillStyle='#beffff66';
  for(const [a,b,r] of dots){
   const x=w*a+5*Math.sin(t+b*80);
   c.fillRect(x,y+((b+1-t*.01*r)%1)*(h-y),r*2,r*2);
   c.fillRect(a*w,y+b*b*15,2+r*22,.7);
  }
 }
 function breath(x,y,size,t){
  if(t<0)return;
  c.save();c.translate(x,y);
  c.lineWidth=1.3;
  for(let n=0;n<5;n++){
   const k=clamp((t+.15-n*.21)/2.3);
   c.strokeStyle='rgba(198,255,255,'+(.82*(1-k))+')';
   c.beginPath();c.ellipse(0,2,size*(.2+1.35*k),size*.09*k,0,0,tau);c.stroke();
  }
  c.fillStyle='#fff';
  for(const [a,b,r] of dots){
   const u=clamp((t-b*.67)/1.44);
   if(!u)continue;
   const mist=r>.36;
   const dx=(a-.47)*u*.87,dy=u*(1.9+r*.5)-u*u*(mist?1.26:2.55);
   if(dy<0)continue;
   c.globalAlpha=(mist?.105:.93)*(1-u*u);
   c.beginPath();c.arc(dx*size,-dy*size,mist?size*(.018+u*.098):size*.009,0,tau);c.fill();
  }
  c.restore();
 }
 function draw(now){
  if(!dialog.open)return;
  const w=sea.clientWidth,h=sea.clientHeight;
  const d=Math.min(devicePixelRatio,2,2000/w);
  if(sea.width!==Math.round(w*d)||sea.height!==Math.round(h*d)){
   sea.width=Math.round(w*d);sea.height=Math.round(h*d);
   layer.width=Math.round(w*(gpu?d:Math.min(1,900/w)));layer.height=Math.round(h*layer.width/w);
  }
  const y=h*(h<530?.16:.205);
  const t=reduce.matches?4.7:Math.min(7,(now-start)/1000);
  c.setTransform(d,0,0,d,0,0);ocean(w,h,y,t);
  if(!mesh)return;
  const up=smooth(t/4.2),level=smooth((t-2.2)/2.1),down=smooth((t-4.8)/2.2);
  const length=Math.min(w*.89,h*(h<730?.57:.70))*(.24+.76*up);
  const view=mat(.08,.88-.69*up,(-.69+.58*level+.115*down));
  const rig=pose(mesh,view,(.32+t/mesh.period)%1,.74-.57*level);
  const vent=rig.tip(1,-.30,.068,0).map(v=>v/mesh.len);
  const x=w*(.68-.17*up-.065*down);
  const cy=y+h*.49*(1-up)+length*(.048*down+vent[1]-.015);
  const scale=layer.width/w;
  const args=[layer.width,layer.height,length*scale/mesh.len,x*scale,cy*scale];
  if(gpu)gpu.draw(mesh,rig,...args);
  else layer.getContext('2d').putImageData(new ImageData(raster(mesh,rig.skin,...args),layer.width,layer.height),0,0);
  c.globalAlpha=.30+.70*smooth((t-2.6)/1.45);c.drawImage(layer,0,0,w,h);c.globalAlpha=1;
  const vx=x+length*vent[0];
  breath(vx,y,Math.min(y*.93,w*.23),t-4.12);
  if(!reduce.matches&&t<7){
   last=now;
   frame=requestAnimationFrame(function tick(time){
    if(time-last<(gpu?16:55))frame=requestAnimationFrame(tick);
    else draw(time);
   });
  }
 }
 function redraw(){cancelAnimationFrame(frame);draw(performance.now())}
 async function show(){
  dialog.showModal();dialog.scrollTop=0;
  if(!mesh){
   redraw();
   try{
    try{gpu=makeGPU(layer)}catch{gpu=null}
    mesh=await texturedMesh(await bytes(species[0]),gpu,()=>true);
   }catch(error){console.warn(error);return}
  }
  start=performance.now();redraw();
 }
 $('home').onclick=show;
 $('leaveIntro').onclick=()=>dialog.close();
 $('tour').onclick=()=>guide.showModal();
 guide.querySelector('button').onclick=()=>guide.close();
 for(const button of document.querySelectorAll('[data-go]')){
  button.onclick=()=>{
   guide.close();dialog.close();
   const tab=$(button.dataset.go);
   tab.click();tab.focus({preventScroll:true});
  };
 }
 dialog.onclose=()=>{
  cancelAnimationFrame(frame);
  try{localStorage.setItem(key,'seen')}catch{}
 };
 window.addEventListener('resize',redraw);
 reduce.addEventListener('change',redraw);
 let seen=false;
 try{seen=localStorage.getItem(key)==='seen'}catch{}
 if(!seen&&!location.hash)show();
})();
