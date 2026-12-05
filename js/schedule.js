/* Fluffy Snow – upcoming schedule on Find Us
   Reads the public schedule sheet 「Fluffy Snow 出店スケジュール（サイト公開用）」 live and shows the events from today to 1 month ahead (Hawaii time).
   Only columns A–E are read: 日付, 曜日, イベント名, 住所, イベント時間.
   Rows with no event name, or whose name contains 申込 / 申し込 / Maybe / 未定, are not shown. */
{
  const SHEET_ID = '1GwmCgnPr40_6D5qpZGbcHd3WRNbM5l1wNGFApMvLssU'; // Fluffy Snow 出店スケジュール（サイト公開用）
  const DAYS_AHEAD = 31;
  const HIDE = /申込|申し込|maybe|未定|^なし$/i;

  const box = document.querySelector('[data-schedule]');
  if (box) {
    const url = 'https://docs.google.com/spreadsheets/d/' + SHEET_ID + '/gviz/tq?tqx=out:csv&tq=' + encodeURIComponent('select A,B,C,D,E');

    const DOW_JA = ['日', '月', '火', '水', '木', '金', '土'];
    const DOW_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const MON_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    // today's date in Hawaii, as a plain y/m/d (UTC-based Date at midnight)
    const hst = new Intl.DateTimeFormat('en-CA', { timeZone: 'Pacific/Honolulu', year: 'numeric', month: '2-digit', day: '2-digit' })
      .format(new Date()).split('-').map(Number);
    const today = Date.UTC(hst[0], hst[1] - 1, hst[2]);
    const until = today + DAYS_AHEAD * 864e5;

    const parseCSV = text => {
      const rows = []; let row = [], cell = '', q = false;
      for (let i = 0; i < text.length; i++) {
        const c = text[i];
        if (q) {
          if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
          else if (c === '"') q = false;
          else cell += c;
        } else if (c === '"') q = true;
        else if (c === ',') { row.push(cell); cell = ''; }
        else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; }
        else if (c !== '\r') cell += c;
      }
      if (cell || row.length) { row.push(cell); rows.push(row); }
      return rows;
    };

    // "12/5" + "土曜日" -> the matching date nearest to today (handles the year change)
    const toDate = (md, dow) => {
      const m = /^(\d{1,2})\/(\d{1,2})/.exec(md.trim());
      if (!m) return null;
      const want = DOW_JA.findIndex(d => dow && dow.trim().startsWith(d));
      let best = null;
      for (const y of [hst[0] - 1, hst[0], hst[0] + 1]) {
        const t = Date.UTC(y, m[1] - 1, m[2]);
        if (want >= 0 && new Date(t).getUTCDay() !== want) continue;
        if (best === null || Math.abs(t - today) < Math.abs(best - today)) best = t;
      }
      return best;
    };

    const clock = (h, min) => {
      h = Number(h); min = min || '00';
      const ap = h >= 12 && h < 24 ? 'pm' : 'am';
      const h12 = h % 12 === 0 ? 12 : h % 12;
      return h12 + ':' + min + ' ' + ap;
    };
    const niceTime = raw => {
      const t = (raw || '').trim();
      if (!t || /未設定|未定/.test(t)) return 'Time TBA';
      const m = /^(\d{1,2})(?::(\d{2}))?\s*[-〜~～–]\s*(\d{1,2})(?::(\d{2}))?$/.exec(t);
      return m ? clock(m[1], m[2]) + ' – ' + clock(m[3], m[4]) : t;
    };

    const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const place = raw => {
      const a = (raw || '').trim();
      if (!a) return '';
      if (/^https?:\/\//.test(a)) return '<a href="' + esc(a) + '" target="_blank" rel="noopener">View map</a>';
      const dms = /^\d+°[^NS]*[NS]\s*\d+°[^EW]*[EW]?/.exec(a);
      const ll = /^-?\d+\.\d+\s*,\s*-?\d+\.\d+/.exec(a);
      // plain names like "Beach Walk" get ", Oahu, HI" so Google Maps lands on the right island
      const q = dms ? dms[0] : ll ? ll[0] : /\b(HI|Hawaii|Oahu)\b/i.test(a) ? a : a + ', Oahu, HI';
      const label = dms || ll ? 'View map' : esc(a);
      return '<a href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q) + '" target="_blank" rel="noopener">' + label + '</a>';
    };

    fetch(url, { cache: 'no-store' }).then(r => r.ok ? r.text() : Promise.reject()).then(text => {
      const rows = parseCSV(text).slice(1);
      const items = [];
      for (const [md = '', dow = '', name = '', addr = '', time = ''] of rows) {
        if (!name.trim()) continue;
        const t = toDate(md, dow);
        if (t === null || t < today || t > until) continue;
        // a cell can hold two events on separate lines; times may be written "Name: time"
        const names = name.split('\n').map(s => s.trim()).filter(Boolean);
        const times = time.split('\n').map(s => s.trim());
        names.forEach((n, i) => {
          if (HIDE.test(n)) return;
          let tm = times.find(x => x.startsWith(n + ':')) || (names.length === 1 ? time : times[i] || '');
          tm = tm.replace(n + ':', '').trim();
          items.push({ t, name: n, addr, time: niceTime(tm) });
        });
      }
      if (!items.length) return;
      const d = t => new Date(t);
      box.innerHTML = '<table class="upcoming"><thead><tr><th>Date</th><th>Day</th><th>Event</th><th>Address</th><th>Time</th></tr></thead><tbody>' +
        items.map(it => '<tr><td class="u-date">' + MON_EN[d(it.t).getUTCMonth()] + ' ' + d(it.t).getUTCDate() +
          '</td><td class="u-day">' + DOW_EN[d(it.t).getUTCDay()] +
          '</td><td class="u-name">' + esc(it.name) +
          '</td><td class="u-addr">' + place(it.addr) +
          '</td><td class="u-time">' + esc(it.time) + '</td></tr>').join('') +
        '</tbody></table>';
    }).catch(() => {});
  }
}
