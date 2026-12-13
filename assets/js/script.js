/* Calvin Gacheru Mwangi — portfolio behaviour.
   Theme toggle, mobile menu, project filters, certificate preview, copy email. */

'use strict';

/* Theme: saved choice, else system preference (set early in <head>) */
(function initTheme() {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  const key = 'portfolio-theme';
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

  const saved = () => {
    try { const v = localStorage.getItem(key); return v === 'light' || v === 'dark' ? v : null; }
    catch { return null; }
  };

  function apply(theme, persist) {
    root.dataset.theme = theme;
    metaTheme?.setAttribute('content', theme === 'dark' ? '#0B1220' : '#F3F5F8');
    if (toggle) {
      const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
      toggle.setAttribute('aria-label', label);
      toggle.setAttribute('title', label);
    }
    if (persist) { try { localStorage.setItem(key, theme); } catch { /* storage blocked */ } }
  }

  apply(root.dataset.theme === 'dark' ? 'dark' : 'light', false);
  toggle?.addEventListener('click', () => apply(root.dataset.theme === 'dark' ? 'light' : 'dark', true));
  prefersDark.addEventListener?.('change', (e) => { if (!saved()) apply(e.matches ? 'dark' : 'light', false); });
})();

/* Mobile menu */
(function initMenu() {
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('menu-toggle');
  if (!nav || !toggle) return;

  const setOpen = (open) => {
    nav.dataset.open = String(open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  setOpen(false);
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.dataset.open === 'true') { setOpen(false); toggle.focus(); }
  });
  document.addEventListener('click', (e) => { if (!nav.contains(e.target)) setOpen(false); });
  window.matchMedia('(min-width: 861px)').addEventListener?.('change', (e) => { if (e.matches) setOpen(false); });
})();

/* Project filters */
(function initFilters() {
  const buttons = document.querySelectorAll('.filter[data-filter]');
  const rows = document.querySelectorAll('#project-index .list-item');
  const status = document.getElementById('filter-status');
  if (!buttons.length || !rows.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      let shown = 0;
      rows.forEach((row) => {
        const match = filter === 'all' || row.dataset.cat === filter;
        row.hidden = !match;
        if (match) shown++;
      });
      if (status) {
        const where = filter === 'all' ? '' : ` in ${btn.textContent.trim()}`;
        status.textContent = `Showing ${shown} project${shown === 1 ? '' : 's'}${where}`;
      }
    });
  });
})();

/* Certificate preview dialog (falls back to opening the PDF) */
(function initCertDialog() {
  const dialog = document.getElementById('cert-dialog');
  const triggers = document.querySelectorAll('[data-cert]');
  if (!dialog || !triggers.length) return;
  const title = document.getElementById('cert-dialog-title');
  const openLink = document.getElementById('cert-open');

  if (typeof dialog.showModal !== 'function') {
    triggers.forEach((btn) => btn.addEventListener('click', () => window.open(btn.dataset.cert, '_blank', 'noopener')));
    return;
  }

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const src = btn.dataset.cert;
      title.textContent = btn.dataset.certTitle || 'Certificate';
      openLink.href = src;
      const oldPdf = document.getElementById('cert-pdf');
      const pdf = oldPdf.cloneNode(true);
      pdf.data = src;
      oldPdf.replaceWith(pdf);
      dialog.showModal();
    });
  });
  document.getElementById('cert-close')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
})();

/* Copy email */
(function initCopyEmail() {
  const btn = document.getElementById('copy-email');
  const status = document.getElementById('copy-status');
  if (!btn) return;
  const label = btn.querySelector('.copy-label');
  let timer;

  btn.addEventListener('click', async () => {
    const email = btn.dataset.email;
    let ok = false;
    try { await navigator.clipboard.writeText(email); ok = true; }
    catch {
      const field = Object.assign(document.createElement('textarea'), { value: email });
      field.setAttribute('readonly', '');
      field.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(field);
      field.select();
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      field.remove();
    }
    label.textContent = ok ? 'Copied' : 'Copy failed';
    status.textContent = ok ? 'Email address copied to clipboard' : `Could not copy. The address is ${email}`;
    btn.classList.toggle('is-copied', ok);
    clearTimeout(timer);
    timer = setTimeout(() => { label.textContent = 'Copy email'; btn.classList.remove('is-copied'); }, 2200);
  });
})();

/* Footer year */
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
