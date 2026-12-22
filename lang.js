// Dil seçimi: TR ya da EN. Önce kayıtlı seçim, yoksa tarayıcı dili.
{
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  const guess = (navigator.language || 'tr').toLowerCase().startsWith('tr') ? 'tr' : 'en';
  const set = (l) => {
    root.dataset.l = l;
    root.lang = l;
    for (const b of document.querySelectorAll('.lang button')) {
      b.setAttribute('aria-pressed', String(b.dataset.l === l));
    }
    const t = root.dataset['title' + l.toUpperCase()];
    if (t) document.title = t;
    try { localStorage.setItem('lang', l); } catch (e) {}
  };
  for (const b of document.querySelectorAll('.lang button')) {
    b.addEventListener('click', () => set(b.dataset.l));
  }
  set(saved === 'tr' || saved === 'en' ? saved : guess);
}
