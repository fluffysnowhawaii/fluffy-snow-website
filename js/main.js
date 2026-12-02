/* Fluffy Snow site script
   Forms are sent by FormSubmit (formsubmit.co) to the email in each form's data-endpoint. */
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

  // forms
  document.querySelectorAll('form[data-form]').forEach(form => {
    const msg = form.querySelector('.form-msg');
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const show = (cls, text) => { msg.className = 'form-msg show ' + cls; msg.textContent = text; };
      const url = form.dataset.endpoint;
      const mail = 'email us at 227kaichi@gmail.com';
      if (inPreview) {
        show('info', 'Messages send from the published website. This preview can’t send, so please ' + mail + '.');
        return;
      }
      const btn = form.querySelector('button[type=submit]');
      btn.disabled = true;
      const label = btn.textContent;
      btn.textContent = 'Sending…';
      try {
        const r = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(Object.fromEntries(new FormData(form)))
        });
        const data = await r.json().catch(() => ({}));
        if (!r.ok || String(data.success) === 'false') throw new Error(data.message || r.status);
        form.reset();
        show('ok', 'Thanks! Your message was sent. We usually reply within 2 business days.');
      } catch (err) {
        const why = String(err && err.message || '');
        if (/activat/i.test(why)) {
          show('info', 'This form is waiting to be activated, so your message was not delivered yet. Please ' + mail + ' for now.');
        } else {
          show('info', 'Your message could not be sent' + (why && isNaN(why) ? ' (' + why + ')' : '') + '. Please try again, or ' + mail + '.');
        }
        console.warn('Form error:', why);
      } finally {
        btn.disabled = false;
        btn.textContent = label;
      }
    });
  });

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
