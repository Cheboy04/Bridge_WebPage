// BRG-86 (R4): testimonial row buttons and the quote-start stand-in. Vanilla, no dependencies; the page is complete without it.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  // Testimonials (§3.6): previous/next scroll the row by one testimonial.
  for (const row of document.querySelectorAll('[data-r4-testimonials]')) {
    const frame = row.parentElement;
    const step = () => {
      const [a, b] = row.querySelectorAll('figure');
      return b ? b.offsetLeft - a.offsetLeft : row.clientWidth;
    };
    for (const [sel, dir] of [['[data-r4-prev]', -1], ['[data-r4-next]', 1]]) {
      const btn = frame.querySelector(sel);
      if (!btn) continue;
      btn.hidden = false;
      btn.addEventListener('click', () => row.scrollBy({ left: dir * step(), behavior: reduce.matches ? 'instant' : 'smooth' }));
    }
  }

  // Quote start (§3.7). ponytail: prototype stand-in, nothing is sent. Native required checks (browser bubbles) plus email-or-phone,
  // then an in-place confirmation. P5 builds the real form with the D3.1 error summary and inline messages.
  for (const form of document.querySelectorAll('form[data-quote-start]')) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.elements.email, tel = form.elements.telefono;
      email.setCustomValidity(email.value.trim() || tel.value.trim() ? '' : 'Indique un correo o un teléfono para responderle.');
      if (!form.reportValidity()) return;
      const sent = form.parentElement.querySelector('[data-quote-start-sent]');
      form.hidden = true;
      sent.hidden = false;
      sent.focus();
    });
  }
})();
