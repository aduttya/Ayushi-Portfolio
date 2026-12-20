// Turns the custom order form into five steps. Without this script the whole form shows at once.
(() => {
  const root = document.querySelector('[data-order]');
  const form = root.querySelector('form');
  const panels = [...form.querySelectorAll('[data-step]')];
  const stepNav = root.querySelector('.step-nav');
  const next = form.querySelector('[data-next]');
  const back = form.querySelector('[data-back]');
  const send = form.querySelector('[data-send]');
  const error = form.querySelector('.form-error');
  const shadeField = form.querySelector('#f-shade').closest('.field');
  const chart = {
    Inches: { XXS: [30,24,34], XS: [32,26,36], S: [34,28,38], M: [36,30,40], L: [38,32,42], XL: [40,34,44] },
    Centimetres: { XXS: [76,61,86], XS: [81,66,91], S: [86,71,97], M: [91,76,102], L: [97,81,107], XL: [102,86,112] }
  };
  let step = 1;
  let unit = 'Inches';

  const value = name => new FormData(form).getAll(name).join(', ').trim();
  const day = () => {
    const d = value('event_date');
    return d ? new Date(d + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  };
  const brief = () => describe({
    create: value('outfit_type'), shape: value('silhouette'),
    shade: value('colour') === 'Pastels' ? 'soft pastels' : value('colour') ? value('color_palette') : '',
    trim: new FormData(form).getAll('embellishment')
  });

  const refresh = () => {
    shadeField.hidden = !['A specific shade', 'Custom colour'].includes(value('colour'));
    root.querySelector('[data-brief]').textContent = brief();
    const occasion = value('occasion');
    const what = !occasion ? 'your event' : occasion === 'Other' ? 'your occasion' : 'a ' + occasion.toLowerCase();
    root.querySelector('[data-when]').textContent = occasion || day()
      ? 'For ' + what + (day() ? ' on ' + day() : '') + '.' : 'Add your occasion and date in step 2.';

    const suffix = unit === 'Inches' ? ' in' : ' cm';
    const body = ['bust', 'waist', 'hip'].filter(k => value(k)).map(k => k + ' ' + value(k) + suffix).join(', ');
    const rows = [['Piece', brief()], ['Your words', value('dream_description')], ['Inspiration', value('inspiration_links')],
      ['Occasion', [value('occasion'), day()].filter(Boolean).join(', ')], ['Delivery', value('timeline')], ['Measurements', body],
      ['Name', value('name')], ['Email', value('email')], ['Phone', value('phone')], ['Budget', value('budget')], ['Notes', value('notes')],
      ['Going to', [value('delivery_address'), value('location'), value('pincode')].filter(Boolean).join(', ')]];
    root.querySelector('[data-review]').replaceChildren(...rows.map(([k, v]) => {
      const row = document.createElement('div');
      const dt = document.createElement('dt');
      const dd = document.createElement('dd');
      dt.textContent = k;
      dd.textContent = v || 'Not added yet';
      row.append(dt, dd);
      return row;
    }));
  };

  const show = (n, focus) => {
    step = n;
    panels.forEach(p => p.hidden = Number(p.dataset.step) !== n);
    stepNav.querySelectorAll('button').forEach(b => b.setAttribute('aria-current', Number(b.dataset.go) === n ? 'step' : 'false'));
    next.hidden = n === panels.length;
    send.hidden = n !== panels.length;
    back.hidden = n === 1;
    if (n < panels.length) next.textContent = 'Next: ' + stepNav.querySelectorAll('.step-name')[n].textContent.toLowerCase();
    error.hidden = true;
    refresh();
    if (focus) {
      panels[n - 1].querySelector('h2').focus({ preventScroll: true });
      stepNav.scrollIntoView({ block: 'start' });
    }
  };

  form.addEventListener('change', e => {
    const { name, value: v } = e.target;
    if (name === 'measurement_unit' && v !== unit) {
      form.querySelectorAll('[data-measure]').forEach(i => {
        const n = parseFloat(i.value);
        if (!isNaN(n)) i.value = v === 'Inches' ? Math.round(n / 2.54 * 2) / 2 : Math.round(n * 2.54);
      });
      unit = v;
    }
    if (name === 'size') chart[unit][v].forEach((n, i) => form.elements[['bust', 'waist', 'hip'][i]].value = n);
    refresh();
  });
  form.addEventListener('input', refresh);
  stepNav.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) show(Number(b.dataset.go), true); });
  next.addEventListener('click', () => show(step + 1, true));
  back.addEventListener('click', () => show(step - 1, true));
  // Enter in a text box moves on instead of sending a half-filled form
  form.addEventListener('keydown', e => {
    if (e.key === 'Enter' && e.target.matches('input') && step < panels.length) { e.preventDefault(); show(step + 1, true); }
  });

  form.noValidate = true;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const bad = [...form.elements].find(el => el.willValidate && !el.checkValidity());
    if (bad) {
      show(Number(bad.closest('[data-step]').dataset.step), false);
      bad.reportValidity();
      return;
    }
    send.disabled = true;
    try {
      const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(res.status);
      root.hidden = true;
      const done = document.querySelector('.order-sent');
      done.hidden = false;
      const thanks = done.querySelector('[data-thanks]');
      thanks.textContent = 'Thank you, ' + value('name').split(' ')[0];
      thanks.focus();
    } catch {
      error.textContent = 'Your request could not be sent. Please try again, or email hello@ayesadreamcouture.com.';
      error.hidden = false;
      send.disabled = false;
    }
  });

  stepNav.hidden = false;
  root.querySelector('.order__aside').hidden = false;
  show(1, false);
})();
