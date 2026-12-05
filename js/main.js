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

  // careers: "Apply for ..." picks the position in the form
  document.querySelectorAll('[data-role]').forEach(a => a.addEventListener('click', () => {
    const sel = document.getElementById('position');
    if (sel) sel.value = a.dataset.role;
  }));

  // forms: normal POST to FormSubmit, which emails us and then opens thanks.html
  document.querySelectorAll('form[data-form]').forEach(form => {
    const msg = form.querySelector('.form-msg');
    form.addEventListener('submit', e => {
      if (!form.reportValidity()) { e.preventDefault(); return; }
      if (inPreview) {
        e.preventDefault();
        msg.className = 'form-msg show info';
        msg.textContent = 'Messages send from the published website. This preview can’t send, so please email us at fluffysnowhawaii@gmail.com.';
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

  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
}
