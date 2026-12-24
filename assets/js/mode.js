// The dark/light button in the sidebar. It flips data-mode on the <html> tag
// (style.css does the rest) and remembers the choice for next time.
document.getElementById('mode-button').addEventListener('click', function () {
  var root = document.documentElement;
  var mode = root.dataset.mode === 'dark' ? 'light' : 'dark';
  root.dataset.mode = mode;
  try { localStorage.setItem('mode', mode); } catch (e) {}
});
