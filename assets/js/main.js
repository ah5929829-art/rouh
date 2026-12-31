/* ROUH — روح
   Reads content.json and writes it into the page.
   The text already sits in index.html, so the page looks right even if this
   file never runs. content.json always wins when it is there. */

(function () {
  'use strict';

  var read = function (obj, path) {
    return path.split('.').reduce(function (acc, key) {
      return acc === null || acc === undefined ? undefined : acc[key];
    }, obj);
  };

  function apply(content) {
    if (!content || typeof content !== 'object') return;

    document.querySelectorAll('[data-cms]').forEach(function (el) {
      var value = read(content, el.getAttribute('data-cms'));
      if (value === undefined || value === null) return;
      var attr = el.getAttribute('data-cms-attr');
      if (attr) el.setAttribute(attr, String(value));
      else el.textContent = String(value);
    });

    document.querySelectorAll('[data-cms-src]').forEach(function (el) {
      var value = read(content, el.getAttribute('data-cms-src'));
      if (value) el.setAttribute('src', String(value));
    });

    document.querySelectorAll('[data-cms-alt]').forEach(function (el) {
      var value = read(content, el.getAttribute('data-cms-alt'));
      if (value) el.setAttribute('alt', String(value));
    });

    document.querySelectorAll('[data-cms-href]').forEach(function (el) {
      var value = read(content, el.getAttribute('data-cms-href'));
      if (value) el.setAttribute('href', String(value));
    });

    /* A row whose text is all blank is hidden, so unused rows can be cleared
       from the admin page instead of left empty. */
    document.querySelectorAll('[data-cms-item]').forEach(function (item) {
      var fields = item.querySelectorAll('[data-cms]:not([data-cms-optional])');
      if (!fields.length) return;
      var blank = Array.prototype.every.call(fields, function (f) {
        return !f.textContent.trim();
      });
      item.hidden = blank;
    });
  }

  window.ROUH_APPLY = apply;

  /* Live preview from /admin: same page in an iframe, fed by postMessage. */
  window.addEventListener('message', function (event) {
    if (event.origin !== window.location.origin) return;
    var data = event.data;
    if (data && data.type === 'rouh:preview' && data.content) apply(data.content);
  });

  var params = new URLSearchParams(window.location.search);
  var isPreview = params.get('preview') === '1';

  if (isPreview) {
    try {
      var draft = window.localStorage.getItem('rouh:draft');
      if (draft) apply(JSON.parse(draft));
    } catch (e) {}
  }

  fetch('content.json', { cache: 'no-store' })
    .then(function (res) { return res.ok ? res.json() : null; })
    .then(function (content) {
      if (!content) return;
      window.ROUH_CONTENT = content;
      if (!isPreview) apply(content);
    })
    .catch(function () { /* opened straight from disk, or no file yet */ });
})();
