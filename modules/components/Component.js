import { ComponentCatalog } from './ComponentCatalog.js';

export class Component {
  constructor(id, type, x=0, y=0, rotation=0, properties={}){
    this.id = id; this.type = type; this.x = x; this.y = y; this.rotation = rotation;
    const def = (ComponentCatalog.find(c=>c.type===type) || {}).properties || {};
    this.properties = {};
    for(const k of Object.keys(def)) this.properties[k] = properties[k] !== undefined ? properties[k] : def[k].default;
    for(const k of Object.keys(properties)) if(!(k in this.properties)) this.properties[k] = properties[k];
    this.ports = (ComponentCatalog.find(c=>c.type===type)||{}).ports || [];
  }
  serialize(){ return {id:this.id,type:this.type,x:this.x,y:this.y,rotation:this.rotation,properties:this.properties}; }
  getPortPosition(portName, opts={width:64,height:40}){
    const def = this.ports.find(p=>p.name===portName) || this.ports[0]; if(!def) return {x:this.x,y:this.y};
    const w = opts.width, h = opts.height; const px = this.x - w/2 + def.x * w; const py = this.y - h/2 + def.y * h; return {x:px,y:py};
  }
}
