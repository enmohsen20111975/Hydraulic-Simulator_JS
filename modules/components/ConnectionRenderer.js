export const ConnectionRenderer = {
  render(ctx,p0,p1,opts={}){
    const cp1 = {x: p0.x + (p1.x-p0.x)*0.25, y: p0.y};
    const cp2 = {x: p1.x - (p1.x-p0.x)*0.25, y: p1.y};
    ctx.save(); ctx.strokeStyle='#333'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(p0.x,p0.y); ctx.bezierCurveTo(cp1.x,cp1.y,cp2.x,cp2.y,p1.x,p1.y); ctx.stroke(); ctx.restore();
    return {p0,cp1,cp2,p3:p1};
  }
};
