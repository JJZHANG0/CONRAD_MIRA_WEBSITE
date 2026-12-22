import { t, language } from './catalog.js'

const portraits=['Barry','Eddy','Ella','Lucas','Molina']
const members=[
 {
  name:t('Haoyue Long','龙浩玥'),
  role:t('Team Lead & Strategy','队长 · 战略与统筹'),
  bio:t('Sets the team’s priorities and coordinates product development and field trials.','明确产品方向，制定阶段目标，协调研发与实测进度。')
 },
 {
  name:t('Borui Shi','施泊睿'),
  role:t('Product Design & Research','产品设计与用户研究'),
  bio:t('Studies how farmers collect samples and designs the hull layout and probe mounts.','调研一线采样需求，设计船体布局，优化探头安装方式。')
 },
 {
  name:t('Ziqing Mo','莫梓晴'),
  role:t('Hardware & Software','软硬件研发'),
  bio:t('Develops the electronics and control software for navigation and water quality sensing.','设计船载电路，开发控制软件，联调导航与水质采集。')
 },
 {
  name:t('Ningxuan Xu','徐宁轩'),
  role:t('Market Research & Finance','市场研究与财务分析'),
  bio:t('Studies customer needs and budgets, estimates costs and recommends pricing.','分析客户需求与预算，核算整机成本，拟定产品价格。')
 },
 {
  name:t('Guangyi Zhou','周光奕'),
  role:t('Market Development','市场拓展与合作'),
  bio:t('Selects target markets, plans field demos and finds local partners.','确定优先推广的场景，策划实地演示，拓展本地合作渠道。')
 }
]

export function team(){
 const url=name=>'./'+name+'.html?lang='+language
 return `<main id="main" class="af-page rf-team">
  <section class="rf-manifest">
    <figure class="rf-portrait"><img src="./field/reform.webp" width="1536" height="1024" fetchpriority="high" alt="${t('The five members of ReForm','ReForm 团队五位成员合影')}"></figure>
    <div class="rf-story">
     <span>${t('The team behind Pool Sentinel','Pool Sentinel 研发团队')}</span>
     <h1>ReForm</h1>
     <p>${t('We’re five student engineers building Pool Sentinel. From the workshop to the Yanshan River, we’ve worked together to map how water quality changes across a river and below its surface.','我们是 ReForm。五名学生，从工作台边走到沿山河畔，一起造出了 Pool Sentinel。我们想知道，从这岸到对岸、从水面到水底，水质会有怎样的变化。')}</p>
    </div>
  </section>
  <section class="rf-members" id="members" aria-labelledby="members-title">
   <h2 id="members-title">${t('Meet the team','团队成员')}</h2>
   <div class="rf-directory">
    <div class="rf-headshots">
     ${portraits.map(name=>`<div class="rf-headshot"><img src="./team/${name.toLowerCase()}.webp" width="480" height="720" loading="lazy" decoding="async" alt="${name}"></div>`).join('')}
    </div>
    <div class="rf-roster">
     ${members.map(({name,role,bio})=>`<article class="rf-member">
      <h3>${name}</h3><span>${role}</span><p>${bio}</p>
     </article>`).join('')}
    </div>
   </div>
  </section>
  <section class="workshop">
   <div><p class="river-eyebrow">${t('Inside the workshop','装配现场')}</p><h2>${t('Before the first launch','下水之前')}</h2><p>${t('We wired the probe and checked the deck assembly in the workshop. A tank test let us see how the pontoons supported the loaded boat before we took it to the river.','接好探头信号线，装上电控舱与电池盒，再把整船放进水槽。出发前，我们先检查双浮筒带载后的吃水。')}</p>
   <a class="river-link" href="${url('impact')}">${t('Follow the river trial','回看沿山河实测')} ↗</a></div>
   <figure><img loading="lazy" src="./field/workbench.webp" width="1100" height="824" alt="${t('Wiring the sensor electronics','连接传感器线路')}"></figure>
   <figure><img loading="lazy" src="./field/tank.webp" width="1100" height="824" alt="${t('Pool Sentinel in the test tank','整船水槽测试')}"></figure>
  </section>
  <section class="rf-partner">
    <div><h2>${t('Talk to the ReForm team','与 ReForm 团队交流')}</h2>
    <p>${t('Tell us about your site and the readings you need. We can help you plan routes, choose probes and connect existing equipment.','告诉我们水域特点和监测目标，团队可以协助规划航线、搭配探头和对接现有设备。')}</p></div>
    <a class="button af-primary" href="${url('contact')}">${t('Contact us','联系我们')} <span aria-hidden="true">↗</span></a>
  </section>
 </main>`
}
