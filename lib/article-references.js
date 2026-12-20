(function () {
  'use strict';
  function format(root) {
    root.classList.add('article-editorial');
    const title = root.querySelector('h1,h2:not(#paper-sources-title)');
    if (title) title.classList.add('article-title');
    const convertHeading = (el, level) => {
      if (!el || /^H[1-6]$/.test(el.tagName)) return;
      const heading = document.createElement(level);
      if (el.id) heading.id = el.id;
      while (el.firstChild) heading.appendChild(el.firstChild);
      el.replaceWith(heading);
    };
    root.querySelectorAll('b[id],font[id]').forEach(el => {
      if (el.id === 'blokowanie-dht') convertHeading(el,'h3');
      else if (/^(finasteryd|alfatradiol|palma-dynia)/.test(el.id)) convertHeading(el,'h4');
    });
    const blocks = Array.from(root.querySelectorAll('div'));
    const empty = el => !el.id && !el.textContent.trim() && !el.querySelector('img,iframe,video,svg,button,input,hr,h1,h2,h3,h4,nav,section,[id]');
    const leaf = el => el.tagName === 'DIV' && !el.querySelector('div,p,h1,h2,h3,h4,h5,ul,ol,nav,section,table,iframe,img,video,script,style');
    const bullet = el => el && leaf(el) && /^[-–]\s+/.test(el.textContent.trim());
    blocks.forEach(el => { if (empty(el)) el.classList.add('article-empty'); });
    blocks.forEach(el => {
      if (!el.isConnected || el.closest('.paper-sources,nav')) return;
      if (!bullet(el)) {
        if (leaf(el) && el.textContent.trim()) el.classList.add('article-paragraph');
        return;
      }
      const list = document.createElement('ul');
      list.className = 'article-list';
      el.before(list);
      let current = el;
      while (bullet(current)) {
        let next = current.nextElementSibling;
        const item = document.createElement('li');
        while (current.firstChild) item.appendChild(current.firstChild);
        const walker = document.createTreeWalker(item, NodeFilter.SHOW_TEXT);
        let text;
        while ((text = walker.nextNode())) {
          if (!text.nodeValue.trim()) continue;
          text.nodeValue = text.nodeValue.replace(/^\s*[-–]\s+/,'');
          break;
        }
        list.appendChild(item); current.remove();
        while (next && next.classList.contains('article-empty')) next = next.nextElementSibling;
        current = next;
      }
    });
  }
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
    format(container);
  }
  if (document.readyState === 'complete') arrange();
  else window.addEventListener('load', arrange, {once:true});
}());