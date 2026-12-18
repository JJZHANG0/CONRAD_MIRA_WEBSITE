const params = new URLSearchParams(location.search);
let savedLanguage;
try { savedLanguage = localStorage.getItem('pool-sentinel-language'); } catch {}
export const language = ['en', 'zh'].includes(params.get('lang')) ? params.get('lang') : ['en','zh'].includes(savedLanguage) ? savedLanguage : navigator.language.startsWith('zh') ? 'zh' : 'en';
