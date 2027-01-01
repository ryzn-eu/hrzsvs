(() => {
  'use strict';
  const base = 'https://github.com/ryzn-eu/Horizonglobal/raw/ba69901063e4ad8c8d540d49868ea3d4ca7da2d2/Ryznengine/download/';
  const files = {
  "Windows": "Ryzn-Engine-1.0.0-Windows-x64.exe",
  "Debian": "Ryzn-Engine_1.0.0_amd64.deb",
  "Linux": "Ryzn-Engine-1.0.0-linux-x86_64.tar.gz",
  "OrionOS": "Ryzn-Engine_1.0.0_amd64.oex"
};
  const hints = navigator.userAgentData;
  const info = [navigator.userAgent, navigator.platform, hints?.platform].join(' ');
  // I browser spesso omettono la distribuzione. In quel caso si usa l'archivio portabile.
  if (hints?.mobile || /Android|iPhone|iPad|iPod|Macintosh|CrOS|Windows Phone|Mobile|aarch64|arm(?:64|v\d+)?\b|i[3-6]86|riscv|ppc64|s390x/i.test(info)) return;
  const os = /Orion[ _-]?OS/i.test(info) ? 'OrionOS' :
    /Windows|Win32|Win64/i.test(info) ? 'Windows' :
    /Debian/i.test(info) ? 'Debian' :
    /Linux/i.test(info) ? 'Linux' : null;
  if (!os) return;
  function enable() {
    const file = files[os];
    for (const link of document.querySelectorAll('[data-ryzn-download]')) {
      link.href = base + file;
      link.download = file;
      link.title = 'Ryzn Engine · ' + os + ' x86-64 · ' + file;
      link.setAttribute('aria-label','Scarica Ryzn Engine per ' + os + ' x86-64');
      const label = link.querySelector('[data-ryzn-label]');
      if (label) label.textContent = 'Scarica per ' + os;
    }
  }
  if (hints?.getHighEntropyValues) {
    hints.getHighEntropyValues(['architecture','bitness']).then(({architecture,bitness})=>{
      if ((!architecture || /^(x86|x86_64|amd64)$/i.test(architecture)) && bitness !== '32') enable();
    },enable);
  } else enable();
})();
