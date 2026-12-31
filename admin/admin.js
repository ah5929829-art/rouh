/* ROUH — لوحة التحكم
   كل حقل هنا بيروح على مفتاح في content.json.
   مفيش سيرفر: التعديل بيتحفظ كمسودة في المتصفح، والتحميل بينزّل الملف. */

(function () {
  'use strict';

  var DRAFT_KEY = 'rouh:draft';

  /* ---------- الحقول ---------- */

  var S = [];

  S.push({ title: 'اسم البراند', fields: [
    { path: 'brand.name', label: 'الاسم بالإنجليزي' },
    { path: 'brand.nameAr', label: 'الاسم بالعربي' }
  ]});

  S.push({ title: 'عنوان الصفحة (اللي بيظهر في جوجل والتاب)', fields: [
    { path: 'seo.title', label: 'عنوان الصفحة' },
    { path: 'seo.description', label: 'وصف الصفحة', type: 'area' }
  ]});

  S.push({ title: 'التواصل', fields: [
    { path: 'contact.whatsapp', label: 'لينك واتساب (wa.me/الرقم)' },
    { path: 'contact.phoneDisplay', label: 'الرقم اللي يظهر على الصفحة' },
    { path: 'contact.whatsappLabel', label: 'نص زرار واتساب' }
  ]});

  S.push({ title: 'أول الصفحة', fields: [
    { path: 'hero.eyebrow', label: 'السطر الصغير فوق العنوان' },
    { path: 'hero.title1', label: 'العنوان — السطر الأول' },
    { path: 'hero.title2', label: 'العنوان — السطر الملون' },
    { path: 'hero.body', label: 'الفقرة تحت العنوان', type: 'area' },
    { path: 'hero.ctaPrimary', label: 'نص الزرار الأساسي' },
    { path: 'hero.ctaSecondary', label: 'نص اللينك اللي جانبه' },
    { path: 'hero.image', label: 'صورة أول الصفحة', type: 'image' },
    { path: 'hero.imageCaption', label: 'السطر الصغير تحت الصورة' },
    { path: 'hero.badgeTop', label: 'الدائرة — السطر العلوي' },
    { path: 'hero.badgeBottom', label: 'الدائرة — السطر السفلي' }
  ]});

  var facts = [];
  for (var i = 0; i < 4; i++) {
    facts.push({ path: 'facts.' + i + '.value', label: 'الرقم ' + (i + 1) });
    facts.push({ path: 'facts.' + i + '.label', label: 'وصف الرقم ' + (i + 1) });
  }
  S.push({ title: 'الأرقام السريعة', fields: facts });

  S.push({ title: 'الشريط اللي في النص', fields: [
    { path: 'strip.text', label: 'الكلام', type: 'area' },
    { path: 'strip.latin', label: 'السطر الإنجليزي الصغير' }
  ]});

  var services = [
    { path: 'services.eyebrow', label: 'السطر الصغير فوق العنوان' },
    { path: 'services.title1', label: 'العنوان — السطر الأول' },
    { path: 'services.title2', label: 'العنوان — السطر الملون' },
    { path: 'services.intro', label: 'الفقرة اللي جانبه', type: 'area' }
  ];
  for (var s = 0; s < 5; s++) {
    services.push({ path: 'services.items.' + s + '.title', label: 'بند ' + (s + 1) + ' — العنوان' });
    services.push({ path: 'services.items.' + s + '.text', label: 'بند ' + (s + 1) + ' — الشرح', type: 'area' });
    services.push({ path: 'services.items.' + s + '.latin', label: 'بند ' + (s + 1) + ' — الكلمة الإنجليزية' });
  }
  S.push({ title: 'اللي بعمله', fields: services });

  var steps = [
    { path: 'steps.eyebrow', label: 'السطر الصغير فوق العنوان' },
    { path: 'steps.title1', label: 'العنوان — السطر الأول' },
    { path: 'steps.title2', label: 'العنوان — السطر الملون' },
    { path: 'steps.image', label: 'صورة القسم', type: 'image' },
    { path: 'steps.imageAlt', label: 'وصف الصورة (للقراءة الصوتية)' }
  ];
  for (var t = 0; t < 3; t++) {
    steps.push({ path: 'steps.items.' + t + '.title', label: 'خطوة ' + (t + 1) + ' — العنوان' });
    steps.push({ path: 'steps.items.' + t + '.text', label: 'خطوة ' + (t + 1) + ' — الشرح', type: 'area' });
  }
  S.push({ title: 'إزاي بنشتغل', fields: steps });

  S.push({ title: 'قسم التواصل', fields: [
    { path: 'contactSection.eyebrow', label: 'السطر الصغير فوق العنوان' },
    { path: 'contactSection.title1', label: 'العنوان — السطر الأول' },
    { path: 'contactSection.title2', label: 'العنوان — السطر الملون' },
    { path: 'contactSection.body', label: 'الفقرة', type: 'area' },
    { path: 'contactSection.note', label: 'السطر الصغير تحت' }
  ]});

  S.push({ title: 'آخر الصفحة', fields: [
    { path: 'footer.line', label: 'سطر الفوتر' },
    { path: 'footer.credit', label: 'حقوق النشر' }
  ]});

  /* ---------- helpers ---------- */

  var state = {};
  var ready = false;

  function getPath(obj, path) {
    return path.split('.').reduce(function (o, k) {
      return o === null || o === undefined ? undefined : o[k];
    }, obj);
  }

  function setPath(obj, path, value) {
    var parts = path.split('.');
    var cur = obj;
    for (var i = 0; i < parts.length - 1; i++) {
      if (cur[parts[i]] === null || typeof cur[parts[i]] !== 'object') cur[parts[i]] = {};
      cur = cur[parts[i]];
    }
    cur[parts[parts.length - 1]] = value;
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  var saveTimer, previewTimer;

  function touched() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try { localStorage.setItem(DRAFT_KEY, JSON.stringify(state)); } catch (e) {}
      updateSize();
    }, 400);
    clearTimeout(previewTimer);
    previewTimer = setTimeout(pushPreview, 250);
  }

  function pushPreview() {
    var frame = document.getElementById('preview');
    if (!frame || !frame.contentWindow) return;
    var origin = location.origin === 'null' ? '*' : location.origin;
    frame.contentWindow.postMessage({ type: 'rouh:preview', content: state }, origin);
  }

  function updateSize() {
    var bytes = new Blob([JSON.stringify(state, null, 2)]).size;
    var kb = bytes / 1024;
    document.getElementById('notice-text').setAttribute('data-size',
      kb > 1024 ? (kb / 1024).toFixed(1) + ' ميجا' : Math.round(kb) + ' كيلوبايت');
    if (noticeVisible) renderNotice();
  }

  /* ---------- notice ---------- */

  var noticeVisible = false;
  var noticeMessage = '';
  var noticeAction = null;

  function showNotice(message, actionLabel, action) {
    noticeMessage = message;
    noticeAction = action || null;
    noticeVisible = true;
    renderNotice(actionLabel);
  }

  function renderNotice(actionLabel) {
    var box = document.getElementById('notice');
    var txt = document.getElementById('notice-text');
    var size = txt.getAttribute('data-size');
    box.hidden = false;
    txt.textContent = noticeMessage + (size ? ' — حجم الملف: ' + size : '');
    var btn = document.getElementById('notice-clear');
    btn.textContent = actionLabel || 'امسح المسودة';
  }

  function hideNotice() {
    noticeVisible = false;
    document.getElementById('notice').hidden = true;
  }

  /* ---------- fields ---------- */

  function buildField(field) {
    var wrap = el('div', 'field');
    var id = 'f-' + field.path.replace(/\./g, '-');
    var label = el('label', null, field.label);
    label.setAttribute('for', id);
    wrap.appendChild(label);

    if (field.type === 'image') {
      wrap.appendChild(buildImageField(field, id));
      return wrap;
    }

    var input;
    if (field.type === 'area') {
      input = el('textarea');
    } else {
      input = document.createElement('input');
      input.type = 'text';
    }
    input.id = id;
    input.value = getPath(state, field.path) || '';
    input.addEventListener('input', function () {
      setPath(state, field.path, input.value);
      touched();
    });
    wrap.appendChild(input);
    return wrap;
  }

  function buildImageField(field, id) {
    var box = el('div', 'img-field');
    var row = el('div', 'img-row');
    var thumb = el('div', 'img-thumb');
    var thumbImg = document.createElement('img');
    thumbImg.alt = '';
    thumb.appendChild(thumbImg);

    var controls = el('div', 'img-controls');
    var pick = el('button', 'ghost', 'اختار صورة من جهازك');
    pick.type = 'button';
    var clear = el('button', 'ghost', 'رجّع الصورة الأصلية');
    clear.type = 'button';
    var pathInput = document.createElement('input');
    pathInput.type = 'text';
    pathInput.id = id;
    var hint = el('div', 'img-hint', 'الصورة بتتصغّر لـ1600 بكسل وتتحفظ جوه content.json. لو الصورة موجودة في فولدر assets، اكتب اسمها هنا بدل ما ترفعها.');

    var btns = el('div', 'img-btns');
    btns.appendChild(pick);
    btns.appendChild(clear);
    controls.appendChild(pathInput);
    controls.appendChild(btns);
    controls.appendChild(hint);

    row.appendChild(thumb);
    row.appendChild(controls);
    box.appendChild(row);

    var current = getPath(state, field.path) || '';

    function syncInput() {
      var isUpload = current.indexOf('data:') === 0;
      pathInput.value = isUpload ? '' : current;
      pathInput.placeholder = isUpload ? 'صورة مرفوعة من الجهاز' : 'assets/img/hero.webp';
    }

    function show(value) {
      if (value) {
        thumbImg.src = value;
        thumb.style.display = '';
      } else {
        thumbImg.removeAttribute('src');
        thumb.style.display = 'none';
      }
    }

    function setCurrent(value) {
      current = value;
      setPath(state, field.path, value);
      show(value);
      syncInput();
      touched();
    }

    syncInput();
    show(current);

    pick.addEventListener('click', function () {
      var fileInput = document.getElementById('img-input');
      fileInput.onchange = function () {
        var file = fileInput.files && fileInput.files[0];
        if (!file) return;
        shrink(file, function (dataUrl) { setCurrent(dataUrl); });
      };
      fileInput.value = '';
      fileInput.click();
    });

    clear.addEventListener('click', function () {
      setCurrent(getPath(originalContent, field.path) || '');
    });

    pathInput.addEventListener('input', function () {
      setCurrent(pathInput.value);
    });

    return box;
  }

  function shrink(file, done) {
    var img = new Image();
    var url = URL.createObjectURL(file);
    img.onload = function () {
      var max = 1600;
      var w = img.naturalWidth;
      var h = img.naturalHeight;
      if (Math.max(w, h) > max) {
        var k = max / Math.max(w, h);
        w = Math.round(w * k);
        h = Math.round(h * k);
      }
      var canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      var ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url);
      var out;
      try { out = canvas.toDataURL('image/webp', 0.82); } catch (e) { out = canvas.toDataURL('image/jpeg', 0.82); }
      if (out.indexOf('data:image/webp') !== 0) out = canvas.toDataURL('image/jpeg', 0.82);
      done(out);
    };
    img.onerror = function () { URL.revokeObjectURL(url); };
    img.src = url;
  }

  /* ---------- render ---------- */

  function render() {
    var host = document.getElementById('groups');
    host.textContent = '';
    S.forEach(function (group) {
      var box = el('section', 'group');
      box.appendChild(el('h2', null, group.title));
      group.fields.forEach(function (f) { box.appendChild(buildField(f)); });
      host.appendChild(box);
    });
  }

  /* ---------- boot ---------- */

  var originalContent = {};

  function boot() {
    fetch('../content.json', { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function (data) {
        state = data;
        originalContent = JSON.parse(JSON.stringify(data));
        ready = true;
        afterLoad();
      })
      .catch(function () {
        ready = false;
        var draft = null;
        try { draft = localStorage.getItem(DRAFT_KEY); } catch (e) {}
        if (draft) {
          try { state = JSON.parse(draft); ready = true; } catch (e) {}
        }
        afterLoad();
        if (ready) {
          showNotice('مش قادر أقرأ content.json من السيرفر، فالشغل ماشي على المسودة المحفوظة على الجهاز.');
        } else {
          var host = document.getElementById('groups');
          host.textContent = '';
          var box = el('div', 'intro-note');
          box.textContent = 'مش قادر أقرأ content.json. لو فاتح الصفحة من جهازك من غير سيرفر، ارفع الموقع الأول أو استورد الملف.';
          var imp = el('button', 'ghost', 'استيراد content.json');
          imp.type = 'button';
          imp.style.marginTop = '10px';
          imp.addEventListener('click', function () { document.getElementById('file-input').click(); });
          box.appendChild(document.createElement('br'));
          box.appendChild(imp);
          host.appendChild(box);
        }
      });
  }

  function afterLoad() {
    if (ready) render();
    updateSize();

    var draft = null;
    try { draft = localStorage.getItem(DRAFT_KEY); } catch (e) {}
    if (draft && ready) {
      try {
        state = JSON.parse(draft);
        render();
        showNotice('فيه مسودة محفوظة على الجهاز وبتظهر في المعاينة. حمّل content.json وارفعه عشان تتطبق على الموقع.');
      } catch (e) {}
    }

    var frame = document.getElementById('preview');
    frame.addEventListener('load', function () {
      setTimeout(pushPreview, 300);
    });
    setTimeout(pushPreview, 800);
  }

  /* ---------- actions ---------- */

  document.getElementById('btn-download').addEventListener('click', function () {
    if (!ready) return;
    var text = JSON.stringify(state, null, 2);
    var blob = new Blob([text], { type: 'application/json;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'content.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    showNotice('الملف اتحمّل. ارفعه مكان content.json في الريبو (نفس الاسم بالظبط).', 'تمام', hideNotice);
  });

  document.getElementById('btn-reset').addEventListener('click', function () {
    try { localStorage.removeItem(DRAFT_KEY); } catch (e) {}
    location.reload();
  });

  document.getElementById('notice-clear').addEventListener('click', function () {
    if (noticeAction) { noticeAction(); return; }
    try { localStorage.removeItem(DRAFT_KEY); } catch (e) {}
    location.reload();
  });

  document.getElementById('file-input').addEventListener('change', function (e) {
    var file = e.target.files && e.target.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        state = JSON.parse(String(reader.result));
        originalContent = JSON.parse(JSON.stringify(state));
        ready = true;
        render();
        updateSize();
        pushPreview();
        showNotice('اتقرأ الملف. راجعه واضغط تحميل لما تخلص.');
      } catch (err) {
        showNotice('الملف مش JSON صالح.');
      }
    };
    reader.readAsText(file);
  });

  document.querySelectorAll('.tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      document.querySelectorAll('.tab').forEach(function (t) { t.classList.remove('is-on'); });
      tab.classList.add('is-on');
      var frame = document.getElementById('preview');
      frame.style.width = tab.getAttribute('data-w') === '390' ? '390px' : '100%';
    });
  });

  document.getElementById('preview').style.width = '390px';

  boot();
})();
