(function () {
  'use strict';
  function isEnglish() {
    const language = (navigator.languages && navigator.languages[0]) || navigator.language || 'pl';
    return !/Googlebot|Google-InspectionTool/i.test(navigator.userAgent || '') && String(language).toLowerCase().split('-')[0] !== 'pl';
  }
  function apply(root, dictionary) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent || parent.closest('script,style,noscript,svg,[aria-hidden="true"]')) return NodeFilter.FILTER_REJECT;
        return Object.prototype.hasOwnProperty.call(dictionary, node.nodeValue.trim().replace(/\s+/g,' ')) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    });
    let text;
    while ((text = walker.nextNode())) {
      const original = text.nodeValue;
      const translated = dictionary[original.trim().replace(/\s+/g,' ')];
      text.nodeValue = (original.match(/^\s*/)||[''])[0] + translated + (original.match(/\s*$/)||[''])[0];
    }
  }
  window.TrychologI18n = { isEnglish, apply };
}());