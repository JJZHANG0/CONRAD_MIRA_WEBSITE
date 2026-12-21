import { t, language } from './catalog.js'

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
