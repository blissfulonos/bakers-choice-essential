'use strict';

(() => {
  const standalone = matchMedia('(display-mode: standalone)');
  const installed = () => standalone.matches || navigator.standalone === true;
  const installButtons = document.querySelectorAll('[data-install]');
  let promptEvent;
  let installedHere = false;

  function displayInstall() {
    for (const button of installButtons) button.hidden = installedHere || installed();
  }

  function connectionChanged() {
    const offline = !navigator.onLine;
    document.body.classList.toggle('offline', offline);
    document.querySelector('#offline').hidden = !offline;
  }
  connectionChanged();
  window.addEventListener('online', connectionChanged);
  window.addEventListener('offline', connectionChanged);
  document.addEventListener('click', event => {
    if (!navigator.onLine && event.target.closest('#whatsapp, #networks a')) {
      event.preventDefault();
      chat();
    }
  });

  if (!window.isSecureContext || !/^https?:$/.test(location.protocol) || !('serviceWorker' in navigator)) return;

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    promptEvent = event;
    displayInstall();
  });
  window.addEventListener('appinstalled', () => {
    promptEvent = null;
    installedHere = true;
    displayInstall();
  });
  standalone.addEventListener('change', displayInstall);

  for (const button of installButtons) {
    button.addEventListener('click', async () => {
      if (promptEvent) {
        const event = promptEvent;
        promptEvent = null;
        try {
          await event.prompt();
          return;
        } catch { /* Fall through to browser instructions. */ }
      }
      openPanel('Install Baker’s Choice', `
        <p>Keep the catalogue and cake designer handy, even when you’re offline.</p>
        <p><strong>iPhone or iPad</strong><br>Open this page in Safari. Tap Share, then Add to Home Screen. If prompted, turn on Open as Web App and tap Add.</p>
        <p><strong>Android or computer</strong><br>Open your browser menu and look for Install app or Add to Home screen. If you don’t see it, try Chrome or Edge.</p>
        <button class="btn wide" data-close>Got it</button>`);
    });
  }

  let updating = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (updating) location.reload();
  });
  navigator.serviceWorker.register('./sw.js', {updateViaCache:'none'}).then(registration => {
    const notice = document.querySelector('#update');
    function offerUpdate() {
      if (registration.waiting && navigator.serviceWorker.controller) notice.hidden = false;
    }
    notice.querySelector('button').onclick = () => {
      if (!registration.waiting) return location.reload();
      updating = true;
      registration.waiting.postMessage('activate-update');
    };
    function watchInstall() {
      registration.installing?.addEventListener('statechange', offerUpdate);
    }
    registration.addEventListener('updatefound', watchInstall);
    watchInstall();
    offerUpdate();
    navigator.serviceWorker.ready.then(displayInstall);
    window.addEventListener('online', () => registration.update().catch(() => {}));
  }).catch(error => console.warn('Offline catalogue unavailable', error));
})();
