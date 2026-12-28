// Emit by distance so a fast sweep leaves a continuous stroke.
const grains=[];
let last,clock=0;
function spray(x,y,amount){
  for(let i=0;i<amount;i++){
    const angle=Math.random()*TAU,speed=12+Math.random()*82;
    grains.push({x,y,vx:cos(angle)*speed,vy:sin(angle)*speed,r:1+Math.random()*3,
      life:1,hue:wrap(clock*65+x*.32+y*.28+Math.random()*36,360)});
  }
  if(grains.length>1250)grains.splice(0,grains.length-1250);
}
for(let i=0;i<240;i++)spray(190+130*sin(i*.026),246+86*sin(i*.052),2);
run(380,500,(dt,t)=>{
  clock=t;
  box(4,4,372,492,32,'#10111a');
  c.clip();c.globalCompositeOperation='lighter';
  if(pointer.down)spray(pointer.x,pointer.y,4);
  for(let i=grains.length-1;i>=0;i--){
    const p=grains[i];
    p.life-=dt*.42;
    if(p.life<=0){grains.splice(i,1);continue}
    p.vx+=sin(p.y*.032+t)*dt*50;p.vy+=cos(p.x*.03+t)*dt*50;
    p.x+=p.vx*dt;p.y+=p.vy*dt;
    const color='hsl('+p.hue+' 94% 62%)';
    c.globalAlpha=p.life*.09;dot(p.x,p.y,p.r*3,color);
    c.globalAlpha=p.life;dot(p.x,p.y,p.r*p.life,color);
  }
  c.globalAlpha=1;
  if(!grains.length)dot(190,250,8+2*sin(t*4),'#d7c3ff');
},(event,x,y)=>{
  if(event==='end')return;
  if(event==='start')last={x,y};
  const n=max(1,Math.ceil(hypot(last.x-x,last.y-y)/3));
  for(let i=1;i<=n;i++)spray(mix(last.x,x,i/n),mix(last.y,y,i/n),3);
  last={x,y};
});
