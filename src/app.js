import {configure,initConfig} from './configure.js'
import './styles.css';
import { home, dock, engineering, solutions, activate, report } from './platform.js';

import './customer.css';
const page = document.body.dataset.page;
import {language} from './language.js'
const t = (en, zh) => language === 'zh' ? zh : en;
const href = (name) => `./${name === 'home' ? 'index' : name}.html?lang=${language}`;
const arrow = '<span aria-hidden="true">↗</span>';
const link = (name, en, zh, style = 'text-link') => `<a class="${style}" href="${href(name)}">${t(en, zh)}${arrow}</a>`;
const tag = (en, zh) => `<div class="eyebrow"><i></i>${t(en, zh)}</div>`;
const logo = `<span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 42 36"><path d="M21 2 38 9v8Q38 27 21 34 4 27 4 17V9ZM5 18Q12 11 21 18T37 18M9 24Q14 20 21 24T33 24"/></svg></span><span>POOL <span class="brand-light">SENTINEL</span></span>`;
document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
const pageNames = { configure:['Configure','整机选配'], index: ['Overview', '首页'], product: ['Probes', '传感器'], technology: ['Technology', '技术能力'], prototype: ['Robot', '产品'], applications: ['Solutions', '场景方案'], impact: ['Survey results', '巡测成果'], team: ['Our Team', '团队'], explore: ['3D water map', '3D 水质地图'], contact: ['Field trials', '试点与服务'] };
document.title = `${t(...pageNames[page])} — Pool Sentinel · ${t('Blue Domain', '蓝域')}`;

function header() {
 return `<a class="skip-link" href="#main">${t('Skip to content', '跳至正文')}</a><header class="site-header"><a class="brand" href="${href('home')}" aria-label="Pool Sentinel ${t('home','首页')}">${logo}</a><nav class="desktop-nav" aria-label="${t('Main navigation','主导航')}">${['prototype','applications','product','technology','explore','team'].map(p => `<a href="${href(p)}" ${p === page ? 'aria-current="page"' : ''}>${t(...pageNames[p])}</a>`).join('')}</nav><div class="header-actions"><button class="language-toggle" id="languageToggle" aria-label="${t('Choose language','选择语言')}"><span aria-hidden="true">◎</span> ${language === 'en' ? 'EN' : '中'}</button>${link('configure','Configure','整机选配','button button-small')}<button class="menu-toggle" id="menuToggle" aria-label="${t('Open navigation','打开导航')}" aria-expanded="false" aria-controls="mobileNav"><span></span><span></span></button></div></header><nav id="mobileNav" class="mobile-nav" hidden aria-label="${t('Mobile navigation','移动端导航')}">${['index','prototype','applications','product','technology','impact','team','explore','configure','contact'].map(p=>`<a href="${href(p)}" ${p === page ? 'aria-current="page"' : ''}>${t(...pageNames[p])}<span aria-hidden="true">↗</span></a>`).join('')}</nav>`;
}
function footer() {
 return `<footer class="site-footer"><div class="footer-top"><a class="brand" href="${href('home')}">${logo}</a><p>${t('One boat. A clearer view<br>at every depth.','一艘船，<br>读懂一片水。')}</p><div>${link('impact','Survey results','巡测成果')}${link('contact','Plan a field trial','试点与服务')}<span>${t('By Team Blue Domain','蓝域团队 · 水可持续发展项目')}</span></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} ${t('Team Blue Domain','蓝域团队')}</span><span>${t('Prototype in development · Illustrative visuals','样机研发中 · 可视化为产品示意')}</span><button class="footer-language" data-open-language>${t('English / 中文','中文 / English')}</button></div></footer>`;
}
function languageDialog() {
 return `<dialog id="languageDialog" class="language-dialog" aria-labelledby="languageTitle"><button class="dialog-close" id="closeLanguage" aria-label="${t('Continue in current language','使用当前语言继续')}">×</button><div class="language-art" aria-hidden="true"><div></div><div></div><div></div><span>蓝域</span></div><div class="eyebrow">ONE PLANET. SHARED WATERS.</div><h2 id="languageTitle">Pool Sentinel<br><span>English / 中文</span></h2><p>选择语言 / Choose your language</p><div class="language-options"><button data-language="en" autofocus class="language-option ${language === 'en' ? 'selected' : ''}"><span><strong>English</strong><small>English</small></span><b>EN <i>↗</i></b></button><button data-language="zh" class="language-option ${language === 'zh' ? 'selected' : ''}"><span><strong>简体中文</strong><small>Chinese, Simplified</small></span><b>中 <i>↗</i></b></button></div><small class="dialog-note">${t('You can change this anytime in the navigation.','你可以随时在导航栏中切换语言。')}</small></dialog>`;
}
function sceneUI(){
 return `<section class="ps-map" data-scene-mode="explore">
 <div class="ps-map-top"><h1>${t('3D water quality map','3D 水质地图')}</h1><span>${t('Simulated readings','模拟数据')}</span></div>
 <div class="ps-chart">
 <div class="ps-water"><div id="scene" role="img" aria-label="${t('Interactive water column','交互式水体剖面')}"></div>
 <div class="ps-views">${[['Overview','总览'],['Surface','水面'],['Underwater','水下']].map(([a,b],i)=>`<button data-view="${['overview','surface','underwater'][i]}" aria-pressed="${i===0}">${t(a,b)}</button>`).join('')}</div>
 <div class="ps-water-controls"><button id="motionToggle"><span id="motionLabel">${t('Pause','暂停')}</span></button><button id="resetView">${t('Reset view','重置视角')}</button></div>
 <div id="loadingScreen">${t('Loading the water map…','正在载入水质地图…')}</div><div id="webglFallback" hidden>${t('3D rendering is unavailable on this device.','当前设备无法加载三维场景。')}${link('impact','Compare depths in 2D','查看分层水质图')}</div></div>
 <aside class="ps-measure">
 <div class="ps-depth-line"><label for="depthSlider">${t('Sampling depth','采样深度')}</label><output id="depthOutput" for="depthSlider"><strong>8.0</strong> m</output></div>
 <input id="depthSlider" aria-label="${t('Depth in meters','深度（米）')}" type="range" min="0" max="24" value="8" step="0.1">
 <div class="ps-quick">${[1,8,16,22].map(n=>`<button data-depth="${n}">${n} m</button>`).join('')}</div>
 <button id="ps-sweep" aria-pressed="false">${t('Scan through depths','逐层扫描')}</button>
 <div class="ps-metrics">${[['do','Dissolved oxygen','溶解氧','mg/L'],['temp','Temperature','水温','°C'],['ph','pH','酸碱度','pH']].map(([k,a,b,u],i)=>`<button class="metric" data-metric="${k}" aria-pressed="${i===0}"><span>${t(a,b)}</span><strong id="${k}Value">—</strong><small>${u}</small></button>`).join('')}</div>
 <div class="ps-legend"><span id="legendMetric">${t('Dissolved oxygen','溶解氧')}</span><div></div><span class="legend-labels"><span>${t('Higher','高')}</span><span>${t('Lower','低')}</span></span></div>
 <div class="ps-toggles"><button id="layerToggle" aria-pressed="true">${t('Data layers','数据图层')} <b></b></button><button id="lifeToggle" aria-pressed="true">${t('Aquatic life','鱼虾生态')} <b></b></button></div>
 </aside></div>
 <p class="ps-scale-note">${t('Drag to rotate. The white ring marks the probe on the selected layer. Choose a reading to change the map. Depths are illustrative.','拖动旋转视角，白圈标出当前水层的采样点。选择读数可切换指标。图中深度为演示值，实际采样范围以选配方案为准。')}</p>
 </section>`
}

function prototype(){return '<main id="main" class="af-page">'+engineering()+'</main>'}
function product(){return '<main id="main">'+dock(true)+faq()+'</main>'}
function applications(){return '<main id="main" class="af-page">'+solutions(true)+dock()+'</main>'}
const capabilities=[
 ['M4 12h32l-5 7H9zM4 26q4-5 8 0t8 0 8 0 8 0M10 12V6h20v6',t('A steady sampling platform','稳定采样'),t('Two floats support a wide deck. The probe descends between them, keeping the sampling point close to the centre of the boat.','两侧浮体共同支撑宽幅甲板，探头从双体之间下放。采样点靠近船体中心，减少船体姿态变化对采样深度的影响。')],
 ['M6 30Q5 10 27 9h6m-7-6 7 6-7 7M10 35l5-6M18 36l5-6',t('Tight turns between sampling sites','灵活转向'),t('Independent thrusters work together on straight runs and vary their thrust through bends. Two drop brackets keep the propellers below the waterline.','两台推进器直航时协同推进，转向时独立调节推力。两只下挂支架让推进器保持入水，方便在狭窄水域掉头、靠近采样点。')],
 ['M3 11h29v18H3zM35 16v8M10 15v10m7-10v10m7-10v10',t('Power matched to the route','按任务规划续航'),t('Choose a battery around route length, sensor load and time on station. The solar deck is designed to supplement power during daylight surveys.','按单次航程、探头功耗和驻留时间选择电池。太阳能上盖方案可在日间辅助补能，实际作业时长以对应配置的水上测试为准。')],
 ['M20 3v7m0 20v7M3 20h7m20 0h7M6 20a14 14 0 1 0 28 0 14 14 0 1 0-28 0M15 25l3-7 7-3-3 7z',t('GPS and inertial navigation','GPS 与 IMU 融合定位'),t('A Kalman filter on the desktop combines GPS updates with motion and heading from the inertial unit. During a short loss of GPS, the track is estimated for up to four seconds, then held until fixes return.','上位机通过卡尔曼滤波融合 GPS 定位与十轴 IMU 惯性数据。定位中断时短时推算，最多约四秒，随后保持位置，等待有效定位恢复。')],
 ['M5 7h30v26H5zM13 14h14v12H13zM10 3v4m10-4v4m10-4v4M10 33v4m10-4v4m10-4v4',t('One controller on board','高度集成的主控系统'),t('A four-layer board connects the propulsion, navigation and sampling systems. Bluetooth brings readings ashore. The operator retains radio takeover and emergency stop.','自研四层主控板连接推进、定位与水质采集模块。蓝牙将数据传回岸端，现场人员可通过遥控器接管或紧急停车。')],
 ['M4 6h32v9H4zM8 15v6m6-6v6m6-6v6m6-6v6m6-6v6M8 25v9m12-9v9m12-9v9',t('Five dedicated probe ports','五个外接位，按需扩展'),t('Navigation and control have their own connections. Combine water quality probes for your site, with power and protocol compatibility checked for each package.','控制与定位使用基础接口。五个外接位可搭配溶解氧、水温、浊度等探头，每套组合单独核对供电和通信协议。')]
]
function technology(){
 return `<main id="main" class="ps-page">
 <div class="ps-intro"><h1>${t('Monitoring from surface to bed','技术能力')}</h1><p>${t('Plan a route, compare depths and return to the areas that need a closer look.','从分层采样到异常复测，每次巡检都围绕水质变化展开。')}</p></div>
 ${intelligence()}
 <div class="ps-capabilities">${capabilities.map(([path,title,desc])=>`<article><svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${path}"/></svg><h2>${title}</h2><p>${desc}</p></article>`).join('')}</div>
 ${cta()}</main>`
}
function intelligence(){
 return `<section class="ps-smart"><header><h2>${t('A second look when readings change','遇到异常，自动安排复测')}</h2><p>${t('Adaptive survey option · In development','智能巡检方案 · 研发中')}</p></header>
 <div class="ps-steps">${[
 [t('Schedule the survey','规划巡检'),t('Set waypoints, depths and time windows for each area.','按水域划分巡测区，安排航点、深度和巡检时段。')],
 [t('Check each layer','分层比对'),t('Compare each point with nearby sites and past readings at the same depth.','分别对比同一水层的邻近点位和历史读数。')],
 [t('Resample locally','局部加密'),t('If a reading falls outside your limits, sample nearby points and adjacent depths.','读数超出设定范围时，增加周边点位并复测相邻水层。')],
 [t('Review the evidence','复核与处置'),t('Mark repeat anomalies on the map and request operator confirmation before aeration.','将重复出现的异常标在图上，配套增氧方案保留人工确认。')]
 ].map(([title,desc],i)=>`<article><b>0${i+1}</b><h3>${title}</h3><p>${desc}</p></article>`).join('')}</div></section>`
}
function cta(){return `<div class="ps-cta">${link('configure','Configure Pool Sentinel','定制整机','button af-primary')}${link('contact','Plan a field trial','了解试点服务')}</div>`}
function faq(){
 const pairs=[
 [t('What will the specification include?','选配后，我能拿到什么？'),t('Your downloadable specification lists the battery capacity you requested, each probe, the aeration setup and the survey mode. You can save it as a PDF and share it with your team.','配置单会逐项列明期望电池容量、每种探头、增氧机配置与巡检方式。你可以下载留存或保存成 PDF，直接交给团队核对。')],
 [t('Will the probes work together?','选好的探头怎样确认兼容？'),t('Before we finalize a trial package, we check supply voltage, data interfaces and calibration requirements. If an item needs an adapter or a different probe, we flag it for your approval.','试点方案确定前，我们会逐项核对供电、数据接口和标定要求。涉及转接或替换的项目，会先列明原因与替代方案，交由你确认。')],
 [t('How will you verify the readings?','怎么验证测量结果？'),t('For a trial, we agree on the reference instrument, sample locations, depths and acceptance criteria in advance. We record discrepancies and repeat the measurement at the same site before drawing conclusions.','试点前共同确定参考仪器、对照点位、采样深度与验收标准。对有差异的读数，我们会保留记录，在同一位置复测后再给出结论。')],
 [t('How long will it run?','能连续工作多久？'),t('We match the power plan to your payload and route. We will provide the conditions behind any runtime figure we quote, including the battery, equipment and survey schedule.','我们会结合载荷与巡检计划匹配电池。给出续航数据时，会同时说明电池容量、搭载设备和巡检工况，方便你判断是否覆盖实际班次。')],
 [t('Can I use the aerators I already own?','能接入我现有的增氧机吗？'),t('We first review the controller interface and site power arrangements. You can keep monitoring separate. Any control integration requires a separate check and your approval.','可以选择只监测，也可以申请评估现有增氧机。我们会先核实控制接口和现场供电条件，未经你确认不会启用设备联动。')],
 [t('Where is my information stored?','我的信息会发到哪里？'),t('The configuration and trial brief are generated in your browser. This site does not send your selections or contact details to a server.','配置单和试点需求说明均在浏览器内生成。网站不会将你的选配信息或联系方式上传到服务器。')]
 ]
 return `<section class="ps-faq"><h2>${t('Before your field trial','试点与服务保障')}</h2>${pairs.map(([q,a])=>`<details><summary>${q}<span>＋</span></summary><p>${a}</p></details>`).join('')}</section>`
}
function impact(){
 return `<main id="main" class="ps-page"><div class="ps-intro"><h1>${t('Measuring the impact','巡检能带来哪些改变？')}</h1><p>${t('Use field records to evaluate coverage, time spent on inspections and the energy used for aeration.','用同一片水域的试点记录，对比巡查覆盖、人员投入与增氧用电。')}</p></div>
 ${report()}${intelligence()}${cta()}</main>`
}
function team(){
 return `<main id="main" class="ps-page"><div class="ps-intro"><h1>${t('Team Blue Domain','蓝域团队')}</h1><p>${t('We are a student engineering team building Pool Sentinel to help pond operators see water quality across a whole pond, including the layers below the surface.','我们是一支学生工程团队。我们开发 Pool Sentinel，希望养殖人员既能看清整塘的水质分布，也能知道水面之下发生了什么。')}</p></div>
 <section class="af-build"><div class="af-preview"><img src="./vessel.webp" alt="Pool Sentinel"></div><div class="ps-progress-copy"><h2>${t('From workshop to water','从工坊到水面')}</h2>
 <p>${t('We designed the twin hulls and built the control board. Our prototype now steers by radio and sends position, heading and dissolved solids readings to a shore computer.','从双体船结构到主控板，我们自己完成了设计与联调。样机已经可以遥控巡航，并向岸端电脑传回位置、航向和溶解性总固体读数。')}</p><p>${t('Our next trials will compare probe readings with reference instruments and test how consistently the boat can return to the same location.','接下来的试点将与参考仪器对照读数，并验证机器人返回同一点位的重复性。')}</p>${link('prototype','See the robot','了解产品设计')}</div></section>${cta()}</main>`
}

function contact(){
 return `<main id="main" class="ps-page"><div class="ps-intro"><h1>${t('Plan a field trial','准备现场试点')}</h1><p>${t('Define the site, the measurements you need and how you will evaluate the results.','明确巡检范围、监测指标和验收要求，整理一份可分享的试点需求。')}</p></div>
 ${faq()}
 <section class="contact-layout wrap"><div class="contact-info"><h2>${t('Your site and goals','现场情况与目标')}</h2><p>${t('Include the size and depth of the water body, your existing equipment and any areas you want to revisit.','请说明水域面积、水深、现有设备和希望重点复测的区域。')}</p><div class="contact-placeholder">${link('configure','Configure your robot','配置整机并导出清单')}</div><p class="small-note">${t('Download a copy of your brief to share with the team. Your details stay on this device.','此表单会在你的设备上生成可下载的需求说明，不会将信息发送给团队。')}</p></div><form id="pilotForm" class="pilot-form"><div class="form-heading"><span>${t('Field trial','合作需求')}</span><h2>${t('Prepare a brief','填写试点需求')}</h2></div><div class="form-row"><label>${t('Your name','你的姓名')}<input name="name" autocomplete="name" required maxlength="100" placeholder="${t('Name','姓名')}" /></label><label>${t('Email','邮箱')}<input name="email" type="email" autocomplete="email" required maxlength="200" placeholder="you@example.com" /></label></div><label>${t('Organization / farm','机构 / 养殖场')}<input name="organization" autocomplete="organization" maxlength="200" placeholder="${t('Optional','选填')}" /></label><label>${t('I’m interested in','我希望了解')}<select name="interest"><option>${t('Field pilot & validation','实地试点与验证')}</option><option>${t('Technical collaboration','技术合作')}</option><option>${t('Project information','项目信息')}</option><option>${t('Other conversation','其他交流')}</option></select></label><label>${t('What would you like to explore?','你想探索什么？')}<textarea name="message" required rows="5" minlength="10" maxlength="4000" placeholder="${t('Describe the site and your monitoring goals (at least 10 characters).','请介绍水塘情况、监测难题或合作想法（至少 10 个字符）。')}"></textarea></label><button type="submit" class="button button-light">${t('Download my brief','下载需求说明')} <span>↓</span></button><p class="form-status" id="formStatus" role="status"></p></form></section>
 </main>`
}
function explore(){return '<main id="main" class="ps-page ps-map-page">'+sceneUI()+report()+'</main>'}
const renderers = { index: home, configure, prototype, product, technology, applications, impact, team, contact, explore };
document.getElementById('app').innerHTML = header() + renderers[page]() + footer() + languageDialog();

// Use the browser language by default; explicit choices persist across real page loads.
const dialog = document.getElementById('languageDialog');
let dialogOpener;
function openLanguage(opener) { dialogOpener = opener; dialog.showModal(); }
function rememberLanguage(value) { try { localStorage.setItem('pool-sentinel-language', value); } catch {} }
function closeLanguage() { rememberLanguage(language); dialog.close(); dialogOpener?.focus(); }
document.getElementById('languageToggle').addEventListener('click', e => openLanguage(e.currentTarget));
document.querySelectorAll('[data-open-language]').forEach(b => b.addEventListener('click', e => openLanguage(e.currentTarget)));
document.getElementById('closeLanguage').addEventListener('click', closeLanguage);
dialog.addEventListener('cancel', e => { e.preventDefault(); closeLanguage(); });
dialog.addEventListener('click', e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if(e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeLanguage(); } });
document.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => { const next = button.dataset.language; rememberLanguage(next); if(next === language) closeLanguage(); else { const url = new URL(location.href); url.searchParams.set('lang',next); location.assign(url); } }));
activate();
if(page==='configure')initConfig();

const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
function closeMenu() { menuToggle.setAttribute('aria-expanded','false'); mobileNav.hidden = true; document.body.classList.remove('menu-open'); }
menuToggle.addEventListener('click', () => { const open = menuToggle.getAttribute('aria-expanded') !== 'true'; menuToggle.setAttribute('aria-expanded',String(open)); mobileNav.hidden = !open; document.body.classList.toggle('menu-open',open); });
addEventListener('keydown', e => { if(e.key === 'Escape' && !mobileNav.hidden) { closeMenu(); menuToggle.focus(); } });
matchMedia('(min-width: 1001px)').addEventListener('change', e => { if(e.matches) closeMenu(); });

const observer = new IntersectionObserver(entries => entries.forEach(entry => { if(entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .08 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.getElementById('pilotForm')?.addEventListener('submit', e => {
 e.preventDefault(); const form=e.currentTarget; if(!form.reportValidity()) return; const data = new FormData(form);
 const content = `${t('Pool Sentinel — Collaboration brief','Pool Sentinel — 合作需求说明')}\n\n${t('Name','姓名')}: ${data.get('name')}\n${t('Email','邮箱')}: ${data.get('email')}\n${t('Organization','机构')}: ${data.get('organization')}\n${t('Interest','意向')}: ${data.get('interest')}\n\n${data.get('message')}\n\n${t('Prepared locally. Not submitted to Team Blue Domain.','本地生成，尚未发送给蓝域团队。')}\n`;
 const url=URL.createObjectURL(new Blob(['\uFEFF'+content],{type:'text/plain;charset=utf-8'})); const a=document.createElement('a'); a.href=url; a.download='Pool-Sentinel-collaboration-brief.txt'; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000);
 document.getElementById('formStatus').textContent=t('Your brief is ready to share. No information was sent.','需求说明已生成，可保存并分享。信息未上传。');
});

if(document.getElementById('scene')) import('./scene.js');