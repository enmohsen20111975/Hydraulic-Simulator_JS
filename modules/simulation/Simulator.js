import {ConnectionRenderer} from '../components/ConnectionRenderer.js';

function bezierPoint(t,p0,c1,c2,p3){
  const u=1-t; const x = u*u*u*p0.x + 3*u*u*t*c1.x + 3*u*t*t*c2.x + t*t*t*p3.x; const y = u*u*u*p0.y + 3*u*u*t*c1.y + 3*u*t*t*c2.y + t*t*t*p3.y; return {x,y};
}

export class Simulator{
  constructor(){ this.particles=[]; }
  computeFlows(components,connections){
    const flows = {};
    for(const c of connections){
      const from = components.find(x=>x.id===c.from.componentId);
      const to = components.find(x=>x.id===c.to.componentId);
      let val=1; if(from && from.type==='pump') val = (from.properties.pressure||100)/50; if(to && to.type==='reservoir') val += (to.properties.pressure||100)/100;
      if(from && from.type==='valve') val *= (from.properties.openFactor||1);
      flows[c.id]=Math.max(0.01, val);
    }
    return flows;
  }
  step(dt,components,connections){
    const flows = this.computeFlows(components,connections);
    // spawn particles
    for(const c of connections){ if(Math.random()< (flows[c.id]*dt*0.2)){ const p0 = {x:c._path.p0.x,y:c._path.p0.y}; this.particles.push({connId:c.id,t:0}); }}
    // advance
    this.particles.forEach(p=> p.t += dt * (flows[p.connId]||0.5) );
    this.particles = this.particles.filter(p=> p.t < 1);
    // sample sensors
    for(const comp of components) if(comp.type==='sensor'){ comp.properties._history = comp.properties._history || []; comp.properties._history.push((Math.random()*1).toFixed(2)); if(comp.properties._history.length>200) comp.properties._history.shift(); }
  }
  draw(ctx,connectionsById){
    // draw particles
    for(const p of this.particles){ const c = connectionsById[p.connId]; if(!c || !c._path) continue; const pos = bezierPoint(p.t,c._path.p0,c._path.cp1,c._path.cp2,c._path.p3); ctx.save(); ctx.fillStyle='rgba(20,120,200,0.9)'; ctx.beginPath(); ctx.arc(pos.x,pos.y,4,0,Math.PI*2); ctx.fill(); ctx.restore(); }
  }
}
