if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('sw.js').catch(error => console.warn('The page will not work offline:', error));
}

const install = $('#install'), steps = $('#install-steps');
const installed = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
/* only iPhones and iPads know navigator.standalone; they have no install dialog, so the button explains the way */
const byHand = navigator.standalone === false && navigator.maxTouchPoints > 0;
let dialog = null;

if (byHand) {
  install.hidden = false;
  install.setAttribute('aria-expanded', 'false');
  install.setAttribute('aria-controls', 'install-steps');
}
addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  dialog = event;
  install.hidden = installed;
});
addEventListener('appinstalled', () => { install.hidden = true; dialog = null; });
install.onclick = async () => {
  if (byHand) {
    steps.hidden = !steps.hidden;
    install.setAttribute('aria-expanded', String(!steps.hidden));
    return;
  }
  if (!dialog) return;
  const asked = dialog;
  dialog = null;
  await asked.prompt();
  await asked.userChoice;
  install.hidden = !dialog;
};
