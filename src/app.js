import {configure,initConfig} from './configure.js'
import './styles.css';
import { home, dock, activate } from './platform.js';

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
import {language,hasLanguageChoice} from './language.js'
import {faq,contact,initContact} from './services.js'
import './services.css'
import {fieldReport,hardware,initField} from './field.js'
import './field.css'
const t = (en, zh) => language === 'zh' ? zh : en;
const href = (name) => `./${name === 'home' ? 'index' : name}.html?lang=${language}`;
const arrow = '<span aria-hidden="true">↗</span>';
const link = (name, en, zh, style = 'text-link') => `<a class="${style}" href="${href(name)}">${t(en, zh)}${arrow}</a>`;
const logo='<span class="ps-logo"><img src="./brand.webp" alt="Pool Sentinel" width="2161" height="728"></span>';
document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
const pageNames = {
 index:['Home','首页'],prototype:['Product','产品'],applications:['Solutions','解决方案'],
 technology:['Technology','技术'],product:['Sensors','传感器'],explore:['3D water quality map','3D 水质地图'],
 team:['Team','团队'],impact:['Field results','实测记录'],contact:['Services','服务'],configure:['Customize your boat','定制整机']
}
document.title = page==='index' ? 'Pool Sentinel · ReForm' : `${t(...pageNames[page])} — Pool Sentinel · ReForm`
const mainPages=['prototype','applications','technology','team','contact']
const techPages=['technology','product','explore','impact']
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
    <a href="${href('applications')}" class="button button-small build-boat">${t('<b>Customize your boat</b><b>Build yours</b>','定制整机')}${arrow}</a>
    <button class="menu-toggle" id="menuToggle" aria-label="${t('Menu','导航菜单')}" aria-expanded="false" aria-controls="mobileNav"><span></span><span></span></button>
  </div>
 </header>
 <nav id="mobileNav" class="mobile-nav" hidden aria-label="${t('Mobile navigation','移动端导航')}">${navLinks(['index',...mainPages])}</nav>`
}
function techNav(){
 const labels=[t('Overview','技术概览'),t('Sensors','传感器'),t('<span class="full-map-title">3D water quality map</span><span class="short-map-title">3D map</span>','3D 水质地图'),t('Field results','实测记录')]
 const entries=techPages.map((p,i)=>`<a href="${href(p)}" ${page===p?'aria-current="page"':''}>${labels[i]}</a>`)
 entries.splice(1,0,`<a class="hardware-link" href="${href('technology')}#hardware">${t('Exploded view','爆炸图')}</a>`)
 return `<nav class="rf-tech-nav" aria-label="${t('Technology','技术')}">${entries.join('')}</nav>`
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
  <div class="footer-bottom"><span>© ${new Date().getFullYear()} ReForm</span><span>${link('contact','Contact us','联系我们')}</span><button class="footer-language" data-open-language>${t('English / 中文','中文 / English')}</button></div>
 </footer>`
}
function languageDialog() {
 return `<dialog id="languageDialog" class="language-dialog" aria-labelledby="languageTitle"><button class="dialog-close" id="closeLanguage" aria-label="${t('Continue in current language','使用当前语言继续')}">×</button><div class="language-brand">${logo}</div>
 <p class="language-motto" lang="en">One boat. <br>A clearer view at every depth.</p>
 <h2 id="languageTitle"><span lang="en">Choose your language</span> <span aria-hidden="true">/</span> <span lang="zh-CN">选择语言</span></h2>
 <div class="language-options">${[['en','English'],['zh','简体中文']].map(([id,name])=>`<button data-language="${id}" lang="${id}" class="language-option ${language===id?'selected':''}" ${language===id?'autofocus':''}><strong>${name}</strong><span aria-hidden="true">${id===language?'✓':'→'}</span></button>`).join('')}</div>
 <small class="dialog-note">${t('You can change this anytime in the navigation.','你可以随时在导航栏中切换语言。')}</small></dialog>`;
}
function prototype(){return '<main id="main" class="af-page">'+robot()+hardware()+'</main>'}
function product(){return '<main id="main" class="af-page rf-sensors">'+techNav()+dock(true)+faq()+'</main>'}
function technology(){
 return `<main id="main" class="ps-page rf-tech">
 ${techNav()}
 ${technologyTour()}
 ${hardware()}
 ${cta()}</main>`
}
function cta(){return `<div class="ps-cta">${link('applications','Customize your boat','定制整机','button af-primary')}${link('contact','Contact us','联系我们')}</div>`}
function impact(){
 return `<main id="main" class="af-page field-page">${techNav()}
 ${fieldReport()}${cta()}</main>`
}
function explore(){return '<main id="main" class="af-page ps-map-page">'+techNav()+waterMap(true)+'<div class="river-next">'+link('impact','View the field recording','查看沿山河实测回放')+'</div></main>'}
// Start the CAD file and environment in parallel with Three.js, after the
// HTML, critical styles and navigation script have had the network to themselves.
if(['index','prototype','product','explore'].includes(page)){
 for(const [href,as] of [['./platform.glb','fetch'],['./studio.png','image']]){
   const link=document.createElement('link')
   Object.assign(link,{rel:'preload',href,as,crossOrigin:'anonymous'})
   document.head.append(link)
 }
}
const renderers = { index: home, configure, prototype, product, technology, applications:configure, impact, team, contact, explore };
document.getElementById('app').innerHTML = header() + renderers[page]() + footer() + languageDialog();

// An explicit choice or dismissal completes the first visit to the homepage.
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
if(page==='index'&&!hasLanguageChoice)openLanguage()
if(page==='contact')initContact()
activate();initField()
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
