(() => {
 const dialog=$('welcome'), guide=$('guide'), sea=$('dive'), c=sea.getContext('2d');
 const layer=document.createElement('canvas'), reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const key='baleines.intro', tau=2*Math.PI;
 let gpu,mesh,frame,start=performance.now(),last;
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
   c.fillRect(x,y+((b+1-(t*.01*r)%1)%1)*(h-y),r*2,r*2);
   c.fillRect(a*w,y+b*b*15,2+r*22,.7);
  }
 }
 // A soft particle for the vapour, with harder droplets falling back into the sea.
 const puff=document.createElement('canvas');
 puff.width=puff.height=64;
 const brush=puff.getContext('2d'),fade=brush.createRadialGradient(32,32,0,32,32,32);
 fade.addColorStop(0,'#fff');fade.addColorStop(1,'#edffff00');
 brush.fillStyle=fade;brush.fillRect(0,0,64,64);
 function breath(x,length,surface,size,t){
  if(t<-.5||t>3.4)return;
  c.save();
  c.lineWidth=1.2;
  for(let n=0;n<6;n++){
   const k=clamp((t+.48-n*.33)/1.95);
   if(k===0||k===1)continue;
   c.strokeStyle='rgba(212,255,255,'+(.78*(1-k))+')';
   c.beginPath();c.ellipse(x+k*size*.18,surface+2,size*(.2+1.55*k),size*.075*k,0,0,tau);c.stroke();
  }
  c.fillStyle='#f6ffff';
  for(const [a,b,r] of dots){
   const age=t-b*.82;
   if(age<=0||age>1.65)continue;
   const mist=r>.32;
   const u=age/1.65;
   const rise=mist?(1-Math.exp(-4*u))*(.48+.38*r):u*(2.5+b)-4.5*u*u;
   const dx=(a-.5)*(.02+(mist?.78:1.2)*u)+.25*u*u;
   // Keep airborne spray at the height where it left the blowholes.
   const emittedAt=4.08+b*.82;
   const sourceY=surface+length*(.019-.067*smooth((emittedAt-3.45)/1.04));
   const px=x+size*dx,py=sourceY-size*rise;
   if(py>surface)continue;
   if(mist){
    const radius=size*(.032+u*(.12+.09*b));
    c.globalAlpha=.22*(1-u)**1.5;
    c.drawImage(puff,px-radius,py-radius,2*radius,2*radius);
   }else{
    c.globalAlpha=.88*(1-u);
    c.beginPath();c.arc(px,py,.45+size*r*.018,0,tau);c.fill();
   }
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
  const t=reduce.matches?4.7:Math.max(0,(now-start)/1000);
  c.setTransform(d,0,0,d,0,0);ocean(w,h,y,t);
  if(!mesh)return;
  const up=smooth(t/4.2),level=smooth((t-2.2)/2.1);
  const crest=smooth((t-3.45)/1.04)*(1-smooth((t-4.9)/1.45));
  const dive=smooth((t-5)/2.65),swim=smooth((t-5.8)/2.4);
  const beat=(t-6)*tau/5.8;
  const length=Math.min(w*.87,h*(h<=600?.39:h<=730?.46:.64))*(.24+.76*up-.09*dive);
  const pitch=-.69+.58*level+.17*dive+swim*(.032*Math.sin(beat)-.06);
  const view=mat(.08+.07*swim*Math.sin(beat*.5),.88-.69*up+.08*swim*Math.sin(beat*.5),pitch);
  // Blend the ascent into a slower stroke. Each shoulder moves on its own joint.
  const phase=(.32+Math.min(t,5)/mesh.period+Math.max(0,t-5)/5.8)%1;
  const rig=pose(mesh,view,phase,.74-.57*level+.32*swim,{
   left:swim*(15*Math.sin(beat+.35)-4),
   right:swim*(14*Math.sin(beat-.4)-4),
   fluke:swim*5*Math.sin(beat-.55)
  });
  const vent=rig.tip(1,-.30,.068,0).map(v=>v/mesh.len);
  const x=w*(.68-.17*up-.012*dive-.028*swim*Math.sin(beat*.5));
  const ventY=y+h*.49*(1-up)+length*(.019-.067*crest);
  const cruiseY=y+length*(.165+.013*Math.sin(beat-.6))+.012*h;
  const cy=(ventY+length*vent[1])*(1-dive)+cruiseY*dive;
  const scale=layer.width/w;
  const args=[layer.width,layer.height,length*scale/mesh.len,x*scale,cy*scale];
  if(gpu)gpu.draw(mesh,rig,...args);
  else layer.getContext('2d').putImageData(new ImageData(raster(mesh,rig.skin,...args),layer.width,layer.height),0,0);
  c.globalAlpha=.30+.70*smooth((t-2.6)/1.45);c.drawImage(layer,0,0,w,h);c.globalAlpha=1;
  const vx=x+length*vent[0];
  // Show the waterline in front of the exposed back.
  if(crest>0){
   c.fillStyle='rgba(191,252,255,'+crest*.72+')';
   for(const [a,b,r] of dots.slice(0,100)){
    c.fillRect(vx+length*(a*.57-.17),y+Math.sin(17*a+5*t)*1.5+b*3,r*length*.04,1);
   }
  }
  breath(vx,length,y,Math.min(y*.86,w*.26),t-4.08);
  if(!reduce.matches&&!document.hidden){
   last=now;
   frame=requestAnimationFrame(function tick(time){
    if(time-last<(gpu?(t<8?16:32):65))frame=requestAnimationFrame(tick);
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
 document.addEventListener('visibilitychange',redraw);
 window.addEventListener('resize',redraw);
 reduce.addEventListener('change',redraw);
 let seen=false;
 try{seen=localStorage.getItem(key)==='seen'}catch{}
 if(!seen&&!location.hash)show();
})();
