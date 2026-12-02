/* Fluffy Snow site script
   Forms post to FormSubmit (formsubmit.co), which emails them and then opens thanks.html. */
{
  // mobile menu
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
      btn.textContent = open ? 'Close' : 'Menu';
    });
  }

  // maps load on click (keeps pages fast and private until asked)
  document.querySelectorAll('.map button[data-q]').forEach(b => {
    b.addEventListener('click', () => {
      const f = document.createElement('iframe');
      f.src = 'https://www.google.com/maps?q=' + encodeURIComponent(b.dataset.q) + '&output=embed';
      f.title = 'Map: ' + b.dataset.q;
      f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      b.parentElement.appendChild(f);
      b.remove();
    });
  });

  // real Google Map on the live site; the Claude preview blocks other sites, so keep the drawn map there
  const inPreview = /claude/.test(location.hostname) ||
    (location.ancestorOrigins && [...location.ancestorOrigins].some(o => /claude/.test(o)));
  document.querySelectorAll('.map[data-embed]').forEach(m => {
    if (inPreview) return;
    const f = document.createElement('iframe');
    f.src = m.dataset.embed.replace(/&amp;/g, '&');
    f.title = m.dataset.title;
    f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    f.allowFullscreen = true;
    m.appendChild(f);
  });

  // contact topic from link (contact.html#event, #media, #partner, #careers)
  const topic = document.getElementById('topic');
  const pick = () => {
    const h = location.hash.slice(1);
    if (topic && h && topic.querySelector('option[value="' + h + '"]')) topic.value = h;
  };
  pick();
  window.addEventListener('hashchange', pick);

  // forms: normal POST to FormSubmit, which emails us and then opens thanks.html
  document.querySelectorAll('form[data-form]').forEach(form => {
    const msg = form.querySelector('.form-msg');
    form.addEventListener('submit', e => {
      if (!form.reportValidity()) { e.preventDefault(); return; }
      if (inPreview) {
        e.preventDefault();
        msg.className = 'form-msg show info';
        msg.textContent = 'Messages send from the published website. This preview can’t send, so please email us at 227kaichi@gmail.com.';
        return;
      }
      const next = form.querySelector('[name=_next]');
      if (next) next.value = new URL(next.dataset.next, location.href).href;
      const btn = form.querySelector('button[type=submit]');
      btn.textContent = 'Sending…';
      btn.disabled = true;
    });
  });
  // re-enable the button if the visitor comes back with the browser's Back button
  window.addEventListener('pageshow', () => {
    document.querySelectorAll('form[data-form] button[type=submit]').forEach(b => {
      b.disabled = false;
      b.textContent = b.closest('form').querySelector('[name=position]') ? 'Send application' : 'Send message';
    });
  });

  // thanks page: application or message wording
  if (location.hash === '#application') {
    document.querySelectorAll('[data-title-message],[data-text-message]').forEach(el => el.hidden = true);
    document.querySelectorAll('[data-title-application],[data-text-application]').forEach(el => el.hidden = false);
  }

  // monthly schedule PDF: shows schedule/this-month.pdf if it exists
  const pdfBox = document.querySelector('.pdf[data-pdf]');
  if (pdfBox) {
    const url = pdfBox.dataset.pdf;
    const link = document.querySelector('[data-pdf-link]');
    if (link) link.hidden = true;
    fetch(url, { method: 'HEAD', cache: 'no-store' }).then(r => {
      const type = r.headers.get('content-type') || '';
      if (!r.ok || !type.includes('pdf')) return;
      if (link) link.hidden = false;
      const v = '?v=' + new Date().toISOString().slice(0, 7); // refresh once a month
      if (window.matchMedia('(min-width: 701px)').matches) {
        const f = document.createElement('iframe');
        f.src = url + v + '#view=FitH';
        f.title = 'This month’s schedule';
        pdfBox.replaceChildren(f);
      } else {
        pdfBox.innerHTML = '<a class="pdf-tap" target="_blank" rel="noopener"><b>This month’s schedule</b><span>Tap to open the PDF</span></a>';
        pdfBox.querySelector('a').href = url + v;
      }
    }).catch(() => {});
  }

  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
}
