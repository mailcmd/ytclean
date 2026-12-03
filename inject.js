const script = document.createElement('script');
script.src = browser.runtime.getURL('before_start.js'); 
const container = document.head || document.documentElement;
container.insertBefore(script, container.children[0]);
//script.remove(); 
console.log('[MSANTE] Script tag added', script);