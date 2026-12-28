// Continuous emission along a sampled line, with a quiet decay into dust.
let last;
const points=[];
function ink(x,y){
  for(let i=0;i<6;i++){
    const a=Math.random()*TAU,r=Math.random()*5;
    points.push({x:x+r*cos(a),y:y+r*sin(a),a,life:1,size:Math.random()*1.8+.5});
  }
  if(points.length>5000)points.splice(0,points.length-5000);
}
const landscape=innerWidth>innerHeight;
run(landscape?760:380,landscape?380:760,dt=>{
  if(pointer.down)ink(pointer.x,pointer.y);
  for(let i=points.length-1;i>=0;i--){
    const p=points[i];p.life-=dt*.31;
    if(p.life<=0){points.splice(i,1);continue}
    const drift=dt*(1+32*(1-p.life)**4);
    p.x+=cos(p.a)*drift;p.y+=sin(p.a)*drift;
    c.globalAlpha=p.life**1.6;
    dot(p.x,p.y,p.size,'#88cdff');
  }
},(event,x,y)=>{
  if(event==='end')return;
  if(event==='start')last={x,y};
  const n=Math.ceil(hypot(last.x-x,last.y-y)/1.3)||1;
  for(let i=1;i<=n;i++)ink(mix(last.x,x,i/n),mix(last.y,y,i/n));
  last={x,y};
});
