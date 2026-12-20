(function () {
  'use strict';
  function arrange() {
    const sources = document.querySelector('.paper-sources');
    if (!sources) return;
    const container = sources.closest('main') || sources.parentElement;
    const footer = Array.from(container.children).find(el => el.matches('footer,.site-footer'));
    container.insertBefore(sources, footer || null);
    const list = sources.querySelector('ol');
    const entries = Array.from(list.children);
    const byUrl = new Map(entries.map(li => [li.querySelector('a').href, li]));
    const ordered = [];
    document.querySelectorAll('.paper-citation a').forEach(link => {
      const entry = byUrl.get(link.href);
      if (!entry) return;
      if (!ordered.includes(entry)) ordered.push(entry);
      link.textContent = '[' + (ordered.indexOf(entry) + 1) + ']';
    });
    entries.forEach(entry => { if (!ordered.includes(entry)) ordered.push(entry); });
    ordered.forEach(entry => list.appendChild(entry));
  }
  if (document.readyState === 'complete') arrange();
  else window.addEventListener('load', arrange, {once:true});
}());