'use strict';
// Set to the published YouTube URL when the walkthrough is available.
const videoURL = '';
const byId = id => document.getElementById(id);
const root = document.documentElement;
const config = JSON.parse(byId('json').textContent);
function setLanguage(lang) {
  const fa = lang === 'fa';
  root.lang = fa ? 'fa' : 'en';
  root.dir = fa ? 'rtl' : 'ltr';
  document.title = fa ? 'راه‌اندازی کی اکسائون در اوپن‌کد | تانل لب' : 'K-EXAONE in OpenCode · TunnelLab';
  const label = byId('lang').querySelector('span');
  label.lang = fa ? 'en' : 'fa';
  label.dir = fa ? 'ltr' : 'rtl';
  label.textContent = fa ? 'English' : 'فارسی';
}
setLanguage(new URLSearchParams(location.search).get('lang'));
byId('lang').onclick = () => {
  setLanguage(root.lang === 'en' ? 'fa' : 'en');
  const url = new URL(location.href);
  if(root.lang === 'fa') url.searchParams.set('lang','fa');
  else url.searchParams.delete('lang');
  try {history.replaceState(null,'',url)} catch {}
};
const tabs = document.querySelectorAll('[data-profile]');
tabs.forEach(tab => tab.onclick = () => {
  const provider = tab.dataset.profile === '2' ? 'exaone2' : 'exaone';
  tabs.forEach(b => b.setAttribute('aria-pressed',String(b===tab)));
  byId('model').textContent = JSON.stringify(provider + '/k-exaone');
  byId('key').textContent = JSON.stringify(config.providers[provider].settings.apiKey);
});
function revealSection(){
  if(location.hash === '#config' || location.hash === '#run'){
    const el = byId(location.hash.slice(1));
    el.open = true;
    el.scrollIntoView({block:'start'});
  }
}
window.addEventListener('hashchange',revealSection);
byId('reveal').onclick = () => {
  if(location.hash === '#config') revealSection();
  else location.hash = 'config';
};
revealSection();
if(videoURL) {
  byId('watch').href=videoURL;
  byId('watch').hidden=false;
  document.querySelector('.soon').hidden=true;
}
document.querySelectorAll('[data-copy]').forEach(button => {
  const old = button.innerHTML;
  let timer;
  button.setAttribute('aria-live','polite');
  button.onclick = async () => {
    const target = byId(button.dataset.copy);
    let ok=false;
    try {
      await navigator.clipboard.writeText(target.textContent);
      ok=true;
    } catch {
      const selection = window.getSelection(), range = document.createRange();
      range.selectNodeContents(target);
      selection.removeAllRanges();
      selection.addRange(range);
      try {ok=document.execCommand('copy')} catch {}
      if(ok) selection.removeAllRanges();
    }
    button.textContent = ok ? (root.lang === 'fa' ? 'کپی شد' : 'Copied!') : 'Ctrl + C';
    clearTimeout(timer);
    timer=setTimeout(()=>{button.innerHTML=old},2200);
  };
});
