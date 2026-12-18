import {t as tr} from './catalog.js'
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n))
export const fieldFunctions = {
  do(x, z) {
    const main = Math.exp(-((x - 3.2) ** 2 / 11 + (z + 0.7) ** 2 / 7));
    const side = Math.exp(-((x + 4.8) ** 2 / 7 + (z - 2.4) ** 2 / 5)) * 0.55;
    return clamp(0.1 + main * 0.9 + side + Math.sin(x * 0.55 + z * 0.4) * 0.045, 0, 1);
  },
  temp(x, z) {
    return clamp(0.12 + Math.exp(-((x + 1.8) ** 2 / 25 + (z - 1.5) ** 2 / 12)) * 0.62 + Math.cos(z * 0.6) * 0.06, 0, 1);
  },
  ph(x, z) {
    return clamp(0.12 + Math.exp(-((x - 4.5) ** 2 / 16 + (z - 2.8) ** 2 / 8)) * 0.66 + Math.sin(x * 0.38) * 0.05, 0, 1);
  },
};

export const sliceScale={do:[8.7,3.8,'mg/L'],temp:[12.9,24,'°C'],ph:[7.72,8.15,'']};
export function updateLegend(activeMetric){
  const [start,end,unit]=sliceScale[activeMetric];
  document.getElementById('legendMetric').textContent=tr('Selected layer','当前水层')+' · '+{do:tr('Dissolved oxygen','溶解氧'),temp:tr('Temperature','水温'),ph:'pH'}[activeMetric];
  document.querySelectorAll('.legend-labels span').forEach((el,i)=>{
    el.textContent=[start,end][i]+' '+unit;
  });
}

export function layerValues(depth,activeMetric,x,z){
 const d=depth/24
  const model = {
    do: [8.7 - d*3.2 + Math.sin(d*Math.PI)*.35, -1.7],
    temp: [22.4 - d*9.5, 1.6],
    ph: [7.72 + Math.sin(d*2.4)*.17, .26],
  };
  const [base,scale]=model[activeMetric];
  const [start,end]=sliceScale[activeMetric];
  const range=[(base-start)/(end-start),scale/(end-start)];
  const reading=k=>(model[k][0]+model[k][1]*fieldFunctions[k](x,z)).toFixed(k==='temp'?1:2);
  return {range,do:reading('do'),temp:reading('temp'),ph:reading('ph')};
}