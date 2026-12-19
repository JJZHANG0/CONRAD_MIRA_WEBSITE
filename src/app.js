import {configure,initConfig} from './configure.js'
import './styles.css';
import { home, dock, activate, report } from './platform.js';

import './customer.css';
import './presentation.css';
import './reform.css'
import './chapters.css'
import './typography.css'
import './specification.css'
import {initChapters} from './chapters.js'
import {technologyTour,initTechnology} from './technology.js'
import './technology.css'
import {robot,initRobot} from './robot.js'
import {team} from './team.js'
import {waterMap} from './survey.js'
const page = document.body.dataset.page;
import {language} from './language.js'
const t = (en, zh) => language === 'zh' ? zh : en;
const href = (name) => `./${name === 'home' ? 'index' : name}.html?lang=${language}`;
const arrow = '<span aria-hidden="true">↗</span>';
const link = (name, en, zh, style = 'text-link') => `<a class="${style}" href="${href(name)}">${t(en, zh)}${arrow}</a>`;
const logo='<span class="ps-logo"><img src="./pool-sentinel.png" alt="Pool Sentinel" width="2161" height="728"></span>';
document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
const pageNames = {
 index:['Home','首页'],prototype:['Robot','产品'],applications:['Solutions','解决方案'],
 technology:['Technology','技术'],product:['Sensors','传感器'],explore:['3D water quality map','3D 水质地图'],
 team:['Team','团队'],impact:['Survey results','巡测成果'],contact:['Support','试点与服务'],configure:['Configure','定制整机']
}
document.title = page==='index' ? 'Pool Sentinel · ReForm' : `${t(...pageNames[page])} — Pool Sentinel · ReForm`
const mainPages=['prototype','applications','technology','team','contact']
const techPages=['technology','product','explore']
const currentPage=page==='configure'?'applications':techPages.includes(page)?'technology':page
function navLinks(pages){
 return pages.map(p=>`<a href="${href(p)}" ${p===currentPage?'aria-current="'+(p===page?'page':'true')+'"':''}>${t(...pageNames[p])}</a>`).join('')
}
function header() {
 return `<a class="skip-link" href="#main">${t('Skip to content', '跳至正文')}</a>
 <header class="site-header">
  <a class="brand" href="${href('home')}" aria-label="Pool Sentinel ${t('home','首页')}">${logo}</a>
  <nav class="desktop-nav" aria-label="${t('Main navigation','主导航')}">${navLinks(mainPages)}</nav>
  <div class="header-actions"><button class="language-toggle" id="languageToggle" aria-label="${t('Choose language','选择语言')}">
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.5" ry="9.5"/><path d="M2 12h20"/></svg>
    ${language==='en'?'EN':'中'}</button>
    ${link('applications','Configure','定制整机','button button-small')}
    <button class="menu-toggle" id="menuToggle" aria-label="${t('Menu','导航菜单')}" aria-expanded="false" aria-controls="mobileNav"><span></span><span></span></button>
  </div>
 </header>
 <nav id="mobileNav" class="mobile-nav" hidden aria-label="${t('Mobile navigation','移动端导航')}">${navLinks(['index',...mainPages])}</nav>`
}
function techNav(){
 const labels=[t('Overview','技术概览'),t('Sensors','传感器'),t('3D water map','3D 水质地图')]
 return `<nav class="rf-tech-nav" aria-label="${t('Technology','技术')}">${techPages.map((p,i)=>`<a href="${href(p)}" ${page===p?'aria-current="page"':''}>${labels[i]}</a>`).join('')}</nav>`
}
function footer() {
 return `${page==='index'?`<div class="ps-return"><a href="#main">${t('Back to top','返回顶部')}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l7-7 7 7M12 5v15"/></svg></a></div>`:''}
 <footer class="site-footer">
  <div class="footer-top">
   <a class="brand" href="${href('home')}">${logo}</a>
   <p>${t('One boat.<br>A clearer view at every depth.','一艘船，<br>读懂一片水。')}</p>
   <nav class="footer-nav" aria-label="${t('Site links','站内导航')}">${navLinks(['prototype','applications','technology','team','impact','contact'])}</nav>
  </div>
  <svg class="footer-tide" viewBox="0 0 1440 76" preserveAspectRatio="none" aria-hidden="true" fill="none">
   ${Array.from({length:9},(_,i)=>`<path d="M-20 ${35+i*4}C244 ${-58+i*6} 470 ${111-i*3} 756 ${39+i*3}S1150 ${-3+i*7} 1470 ${48-i*3}"/>`).join('')}
  </svg>
  <div class="footer-bottom"><span>© ${new Date().getFullYear()} ReForm</span><span>${t('Development is ongoing. We have tested the core functions on our prototype.','产品持续研发中，样机已实现功能测试')}</span><button class="footer-language" data-open-language>${t('English / 中文','中文 / English')}</button></div>
 </footer>`
}
function languageDialog() {
 return `<dialog id="languageDialog" class="language-dialog" aria-labelledby="languageTitle"><button class="dialog-close" id="closeLanguage" aria-label="${t('Continue in current language','使用当前语言继续')}">×</button><div class="language-brand">${logo}</div>
 <p class="language-motto" lang="en">One boat. <br>A clearer view at every depth.</p>
 <h2 id="languageTitle"><span lang="en">Choose your language</span> <span aria-hidden="true">/</span> <span lang="zh-CN">选择语言</span></h2>
 <div class="language-options">${[['en','English'],['zh','简体中文']].map(([id,name])=>`<button data-language="${id}" lang="${id}" class="language-option ${language===id?'selected':''}" ${language===id?'autofocus':''}><strong>${name}</strong><span aria-hidden="true">${id===language?'✓':'→'}</span></button>`).join('')}</div>
 <small class="dialog-note">${t('You can change this anytime in the navigation.','你可以随时在导航栏中切换语言。')}</small></dialog>`;
}
function prototype(){return '<main id="main" class="af-page">'+robot()+'</main>'}
function product(){return '<main id="main" class="af-page rf-sensors">'+techNav()+dock(true)+faq()+'</main>'}
function technology(){
 return `<main id="main" class="ps-page rf-tech">
 ${techNav()}
 <div class="ps-intro"><h1>${t('Survey technology','技术能力')}</h1></div>
 ${technologyTour()}
 ${cta()}</main>`
}
function cta(){return `<div class="ps-cta">${link('applications','Configure Pool Sentinel','定制整机','button af-primary')}${link('contact','Plan a field trial','了解试点服务')}</div>`}
function faq(){
 const pairs=[
 [t('What does my specification include?','选配后，我能拿到什么？'),t('Your downloadable specification lists the battery version and capacity, each probe, the aeration setup and the survey mode. You can save it as a PDF and share it with your team.','配置单会逐项列明电池版本与容量、每种探头、增氧机配置与巡检方式。你可以下载留存或保存成 PDF，直接交给团队核对。')],
 [t('Will the probes work together?','选好的探头怎样确认兼容？'),t('Before we finalize a trial package, we check supply voltage, data interfaces and calibration requirements. If an item needs an adapter or a different probe, we flag it for your approval.','试点方案确定前，我们会逐项核对供电、数据接口和标定要求。涉及转接或替换的项目，会先列明原因与替代方案，交由你确认。')],
 [t('How will you verify the readings?','怎么验证测量结果？'),t('For a trial, we agree on the reference instrument, sample locations, depths and acceptance criteria in advance. We record discrepancies and repeat the measurement at the same site before drawing conclusions.','试点前共同确定参考仪器、对照点位、采样深度与验收标准。对有差异的读数，我们会保留记录，在同一位置复测后再给出结论。')],
 [t('How long will it run?','能连续工作多久？'),t('Runtime depends on the route and payload. When we quote a runtime, we specify the battery, equipment and survey schedule used to measure it.','我们会结合载荷与巡检计划匹配电池。给出续航数据时，会同时说明电池容量、搭载设备和巡检工况，方便你判断是否覆盖实际班次。')],
 [t('Can I use the aerators I already own?','能接入我现有的增氧机吗？'),t('We first review the controller interface and site power arrangements. You can keep monitoring separate. Any control integration requires a separate check and your approval.','可以选择只监测，也可以申请评估现有增氧机。我们会先核实控制接口和现场供电条件，未经你确认不会启用设备联动。')],
 [t('Where is my information stored?','我的信息会发到哪里？'),t('Your browser creates both documents locally. Your selections and contact details stay on your device.','配置单和试点需求说明均在浏览器内生成。网站不会将你的选配信息或联系方式上传到服务器。')]
 ]
 return `<section class="ps-faq"><h2>${t('Field trials and support','试点与服务保障')}</h2>${pairs.map(([q,a])=>`<details><summary>${q}<span>＋</span></summary><p>${a}</p></details>`).join('')}</section>`
}
function impact(){
 return `<main id="main" class="ps-page"><div class="ps-intro"><h1>${t('What changes after a survey?','巡检能带来哪些改变？')}</h1><p>${t('Use field records to evaluate coverage, time spent on inspections and the energy used for aeration.','用同一片水域的试点记录，对比巡查覆盖、人员投入与增氧用电。')}</p></div>
 ${report()}${intelligence()}${cta()}</main>`
}
function contact(){
 return `<main id="main" class="ps-page"><div class="ps-intro"><h1>${t('Plan a field trial','准备现场试点')}</h1></div>
 ${faq()}
 <section class="contact-layout wrap"><div class="contact-info"><h2>${t('Your site and goals','现场情况与目标')}</h2><p>${t('Include the size and depth of the water body, your existing equipment and any areas you want to revisit.','请说明水域面积、水深、现有设备和希望重点复测的区域。')}</p><div class="contact-placeholder">${link('applications','Configure your robot','配置整机并导出清单')}</div><p class="small-note">${t('Download your brief to share with ReForm. This form saves a local file and does not send us your details.','此表单会在你的设备上生成可下载的需求说明，不会将信息发送给团队。')}</p></div><form id="pilotForm" class="pilot-form"><div class="form-heading"><h2>${t('Describe your project','填写试点需求')}</h2></div><div class="form-row"><label>${t('Your name','你的姓名')}<input name="name" autocomplete="name" required maxlength="100" placeholder="${t('Name','姓名')}" /></label><label>${t('Email','邮箱')}<input name="email" type="email" autocomplete="email" required maxlength="200" placeholder="you@example.com" /></label></div><label>${t('Organization / farm','机构 / 养殖场')}<input name="organization" autocomplete="organization" maxlength="200" placeholder="${t('Optional','选填')}" /></label><label>${t('Area of interest','我希望了解')}<select name="interest"><option>${t('Field pilot & validation','实地试点与验证')}</option><option>${t('Technical collaboration','技术合作')}</option><option>${t('Project information','项目信息')}</option><option>${t('Other conversation','其他交流')}</option></select></label><label>${t('What would you like to test?','你想探索什么？')}<textarea name="message" required rows="5" minlength="10" maxlength="4000" placeholder="${t('Describe the site and your monitoring goals (at least 10 characters).','请介绍水塘情况、监测难题或合作想法（至少 10 个字符）。')}"></textarea></label><button type="submit" class="button button-light">${t('Download my brief','下载需求说明')} <span>↓</span></button><p class="form-status" id="formStatus" role="status"></p></form></section>
 </main>`
}
function explore(){return '<main id="main" class="af-page ps-map-page">'+techNav()+waterMap(true)+'</main>'}
const renderers = { index: home, configure, prototype, product, technology, applications:configure, impact, team, contact, explore };
document.getElementById('app').innerHTML = header() + renderers[page]() + footer() + languageDialog();

// Use the browser language by default; explicit choices persist across real page loads.
const dialog = document.getElementById('languageDialog');
let dialogOpener;
function openLanguage(opener) { dialogOpener = opener; dialog.showModal(); }
function rememberLanguage(value) { try { localStorage.setItem('pool-sentinel-language', value); } catch {} }
function closeLanguage() { rememberLanguage(language); dialog.close(); dialogOpener?.focus(); }
document.getElementById('languageToggle').addEventListener('click', e => {closeMenu();openLanguage(e.currentTarget)});
document.querySelectorAll('[data-open-language]').forEach(b => b.addEventListener('click', e => openLanguage(e.currentTarget)));
document.getElementById('closeLanguage').addEventListener('click', closeLanguage);
dialog.addEventListener('cancel', e => { e.preventDefault(); closeLanguage(); });
dialog.addEventListener('click', e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if(e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) closeLanguage(); } });
document.querySelectorAll('[data-language]').forEach(button => button.addEventListener('click', () => { const next = button.dataset.language; rememberLanguage(next); if(next === language) closeLanguage(); else { const url = new URL(location.href); url.searchParams.set('lang',next); location.assign(url); } }));
activate();
if(page==='prototype')initRobot()
if(page==='technology')initTechnology()
if(page==='configure'||page==='applications')initConfig()
initChapters()

const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
function closeMenu() { menuToggle.setAttribute('aria-expanded','false'); mobileNav.hidden = true; document.body.classList.remove('menu-open'); }
menuToggle.addEventListener('click', () => { const open = menuToggle.getAttribute('aria-expanded') !== 'true'; menuToggle.setAttribute('aria-expanded',String(open)); mobileNav.hidden = !open; document.body.classList.toggle('menu-open',open); });
addEventListener('keydown', e => { if(e.key === 'Escape' && !mobileNav.hidden) { closeMenu(); menuToggle.focus(); } });
matchMedia('(min-width: 1091px)').addEventListener('change', e => { if(e.matches) closeMenu(); });


document.getElementById('pilotForm')?.addEventListener('submit', e => {
 e.preventDefault(); const form=e.currentTarget; if(!form.reportValidity()) return; const data = new FormData(form);
 const content = `${t('Pool Sentinel — Collaboration brief','Pool Sentinel — 合作需求说明')}\n\n${t('Name','姓名')}: ${data.get('name')}\n${t('Email','邮箱')}: ${data.get('email')}\n${t('Organization','机构')}: ${data.get('organization')}\n${t('Interest','意向')}: ${data.get('interest')}\n\n${data.get('message')}\n\n${t('Prepared locally. Not submitted to ReForm.','本地生成，尚未发送给 ReForm 团队。')}\n`;
 const url=URL.createObjectURL(new Blob(['\uFEFF'+content],{type:'text/plain;charset=utf-8'})); const a=document.createElement('a'); a.href=url; a.download='Pool-Sentinel-collaboration-brief.txt'; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000);
 document.getElementById('formStatus').textContent=t('Your brief is ready to share. No information was sent.','需求说明已生成，可保存并分享。信息未上传。');
});
