export const ComponentCatalog = [
  {type:'pump',display:'Pump',ports:[{name:'out',x:1,y:0.5}],properties:{pressure:{default:120},speed:{default:1}}},
  {type:'valve',display:'Valve',ports:[{name:'in',x:0,y:0.5},{name:'out',x:1,y:0.5}],properties:{openFactor:{default:1}}},
  {type:'reservoir',display:'Reservoir',ports:[{name:'out',x:1,y:0.5}],properties:{pressure:{default:100}}},
  {type:'pipe',display:'Pipe',ports:[{name:'a',x:0,y:0.5},{name:'b',x:1,y:0.5}],properties:{diameter:{default:10},length:{default:100},roughness:{default:0.02}}},
  {type:'sensor',display:'Sensor',ports:[{name:'in',x:0,y:0.5}],properties:{_history:{default:[]},label:{default:'S'}}},
];
