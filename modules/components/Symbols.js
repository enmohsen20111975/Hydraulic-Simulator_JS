export function drawPump(ctx,x,y,w,h){
  ctx.save(); ctx.translate(x,y);
  ctx.fillStyle='#b33'; ctx.beginPath(); ctx.ellipse(0,0,w*0.35,h*0.35,0,0,Math.PI*2); ctx.fill();
  ctx.fillStyle='#fff'; ctx.beginPath(); ctx.moveTo(-w*0.15, -h*0.1); ctx.lineTo(w*0.2,0); ctx.lineTo(-w*0.15,h*0.1); ctx.fill();
  ctx.restore();
}
export function drawValve(ctx,x,y,w,h,openFactor=1){ ctx.save(); ctx.translate(x,y); ctx.strokeStyle='#333'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(-w*0.4,0); ctx.lineTo(w*0.4,0); ctx.moveTo(-w*0.05,-h*0.35); ctx.lineTo(-w*0.05,h*0.35); ctx.stroke(); ctx.restore(); }
export function drawReservoir(ctx,x,y,w,h){ ctx.save(); ctx.translate(x,y); ctx.fillStyle='#257'; ctx.fillRect(-w*0.45,-h*0.35,w*0.9,h*0.7); ctx.restore(); }
export function drawPipeSymbol(ctx,x,y,w,h){ ctx.save(); ctx.translate(x,y); ctx.strokeStyle='#666'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(-w*0.45,0); ctx.lineTo(w*0.45,0); ctx.stroke(); ctx.restore(); }
