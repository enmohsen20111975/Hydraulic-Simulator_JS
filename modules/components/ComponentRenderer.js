import * as S from './Symbols.js';
export const ComponentRenderer = {
  render(ctx,comp,opts={width:80,height:48}){
    const x = comp.x, y = comp.y, w=opts.width, h=opts.height;
    if(comp.type==='pump') S.drawPump(ctx,x,y,w,h);
    else if(comp.type==='valve') S.drawValve(ctx,x,y,w,h,comp.properties.openFactor||1);
    else if(comp.type==='reservoir') S.drawReservoir(ctx,x,y,w,h);
    else if(comp.type==='pipe') S.drawPipeSymbol(ctx,x,y,w,h);
    else if(comp.type==='sensor'){
      ctx.save(); ctx.translate(x,y); ctx.fillStyle='#090'; ctx.beginPath(); ctx.arc(0,0,8,0,Math.PI*2); ctx.fill(); ctx.restore();
    }
    if(opts.showLabel){ ctx.fillStyle='#000'; ctx.font='12px sans-serif'; ctx.fillText(comp.type, x- w/2 +4, y - h/2 -6); }
  }
};
