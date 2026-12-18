import {language} from './language.js'
export {language}
const zh=language==='zh'
export const t=(en,cn)=>zh?cn:en
export const sensors=[
 ['DO','Dissolved oxygen','溶解氧','Compare oxygen levels between the feeding zone and the far bank.','对比投饵区和远岸的氧含量，确定优先复测点。','#57efdd'],
 ['T°','Water temperature','水温','Track temperature changes between the surface and deeper water.','记录表层和深层水温，帮助识别水体分层。','#ffae73'],
 ['pH','pH','酸碱度','Compare pH across sites and revisit changes over the day.','对照不同点位的酸碱度，追踪日内变化。','#baabff'],
 ['TDS','Total dissolved solids','溶解性总固体','Estimate dissolved solids and compare readings along a route.','估算水中溶解性总固体，比较沿途读数的变化。','#7dbdff'],
 ['NTU','Turbidity','浊度','Trace a plume of suspended material back toward an inlet.','沿入水口追踪悬浮颗粒扩散范围。','#f9d180'],
 ['Chl-a','Chlorophyll a','叶绿素 a','Look for areas of elevated algal pigment for follow-up sampling.','定位藻类色素相对集中的水域，安排复采。','#8cebb1'],
 ['EC','Conductivity','电导率','Compare conductivity at confluences and along the shoreline.','比较河流交汇处和沿岸水体的导电性。','#63d3ff'],
 ['ORP','Redox potential','氧化还原电位','Compare oxidation and reduction conditions along a treatment line.','沿处理流程比较不同水区的氧化还原状态。','#ff99a1']
].map(([code,en,cn,a,b,color])=>({code,name:t(en,cn),description:t(a,b),color}))
export const bundles=[
 {name:t('Shrimp ponds','虾塘养殖'),title:t('Does enough oxygen reach the pond floor?','虾活动的底层，氧够吗？'),desc:t('Compare surface and bottom readings near feeding stations and aerators before dawn. Revisit the places where oxygen drops most sharply.','清晨沿投饵区与增氧机巡测，把表层和近底层的溶解氧放在一起看。优先复测氧含量降幅最大的点位。'),result:t('Oxygen distribution map','分区溶解氧图'),ids:[0,1,2],value:'6.82',unit:'mg/L',color:'#59e2dd',icon:'M3 12Q10 3 19 12Q10 21 3 12ZM18 12l4-4v8zM8 11v1'},
 {name:t('Urban rivers','城市河道'),title:t('How far does a plume travel?','排口的浑水，扩散到了哪里？'),desc:t('Compare turbidity and conductivity upstream and downstream of an outfall. Flag unusual readings for a second sample.','在排口上下游对照浊度与电导率，标记疑似受影响的河段，安排复采核验。'),result:t('Upstream and downstream profile','上下游水质剖面'),ids:[4,3,2,6],value:'12.4',unit:'NTU',color:'#80bcff',icon:'M2 17h20M4 17V9h5v8M10 17V4h5v13M16 17v-6h4v6M3 21q3-2 6 0t6 0t6 0'},
 {name:t('Lakes & reservoirs','湖泊水库'),title:t('Where should we sample next?','下一次采样，去哪里？'),desc:t('Cross the inlet and open water. Compare chlorophyll, temperature and oxygen at different depths to plan a second survey.','从入库口驶向开阔水面，结合叶绿素 a、水温和溶解氧的分层变化，筛选下一轮人工采样点。'),result:t('Depth profiles and sampling sites','分层剖面与复采点'),ids:[5,1,0,4,2],value:'8.60',unit:'µg/L',color:'#89e8b3',icon:'M2 15l7-11 8 11M13 9l3-4 6 10M4 15h16M3 20q3-2 6 0t6 0t6 0'},
 {name:t('Water treatment','水处理巡检'),title:t('How does each basin compare?','不同处理池，差异在哪里？'),desc:t('Sample each basin at the same depths. Compare redox potential and oxygen to identify zones that need an aeration check.','在各处理池按相同深度采样，对比氧化还原电位和溶解氧，找出需要检查曝气的区域。'),result:t('Basin comparison report','处理池对比报告'),ids:[7,0,2,1],value:'+182',unit:'mV',color:'#bca4ff',icon:'M3 19V9l6 4V8l6 4 1-8h3l1 15H3ZM7 16h2m3 0h2'}
]
export function kitIndex(){const k=Number(new URLSearchParams(location.search).get('kit'));return Number.isInteger(k)&&bundles[k]?k:0}
