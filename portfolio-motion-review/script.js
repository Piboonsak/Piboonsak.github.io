(() => {
  const steps = [...document.querySelectorAll('.step')];
  const panels = [...document.querySelectorAll('.step-panel')];
  const activate = (button) => {
    steps.forEach((step) => {
      const active = step === button;
      step.classList.toggle('is-active', active);
      step.setAttribute('aria-selected', String(active));
      step.tabIndex = active ? 0 : -1;
    });
    panels.forEach((panel) => { panel.hidden = panel.id !== button.getAttribute('aria-controls'); });
  };
  steps.forEach((step, index) => {
    step.addEventListener('click', () => activate(step));
    step.addEventListener('keydown', (event) => {
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? steps.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + steps.length) % steps.length;
      steps[next].focus(); activate(steps[next]);
    });
  });
  const tabs = [...document.querySelectorAll('.tab')];
  const tabPanels = [...document.querySelectorAll('.tab-panel')];
  const activateTab = (tab) => {
    tabs.forEach((item) => { const active = item === tab; item.classList.toggle('is-active', active); item.setAttribute('aria-selected', String(active)); item.tabIndex = active ? 0 : -1; });
    tabPanels.forEach((panel) => { panel.hidden = panel.id !== tab.getAttribute('aria-controls'); });
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      tabs[next].focus(); activateTab(tabs[next]);
    });
  });
  document.querySelectorAll('[data-reveal]').forEach((item) => item.classList.add('is-visible'));
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } });
    }, {threshold: 0.18});
    document.querySelectorAll('[data-reveal]').forEach((item) => { item.classList.remove('is-visible'); revealObserver.observe(item); });
  }
})();
  document.documentElement.classList.add('js-enabled');
