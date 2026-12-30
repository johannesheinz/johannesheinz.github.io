/* choices stay in this browser and are never sent anywhere */
const recall = key => { try { return localStorage.getItem(key); } catch { return null; } };
const remember = (key, value) => { try { value === null ? localStorage.removeItem(key) : localStorage.setItem(key, value); } catch { /* storage is blocked: the choice lasts until the page is closed */ } };
const systemLight = matchMedia('(prefers-color-scheme: light)');
function dress(theme = recall('theme')) {
  const root = document.documentElement;
  if (theme) root.dataset.theme = theme; else delete root.dataset.theme;
  const light = theme ? theme === 'light' : systemLight.matches;
  document.querySelector('meta[name=theme-color]').content = light ? '#0090b0' : '#031a21';
  document.querySelector('#theme')?.setAttribute('aria-checked', !light);
}
systemLight.addEventListener('change', () => dress());
dress();
