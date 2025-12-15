export class Connection {
  constructor(id,from,to){ this.id=id; this.from=from; this.to=to; }
  serialize(){ return {id:this.id,from:this.from,to:this.to}; }
}
