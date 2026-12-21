(() => {
  'use strict';

  const labels = {
    en: {
      title: 'Application updates',
      lead: 'Release information for FUNTHA Network applications.',
      refresh: 'Refresh status',
      loading: 'Loading release information…',
      development: 'In development · No stable release available',
      error: 'Release information is temporarily unavailable.',
      published: 'Published',
      view: 'View releases'
    },
    uk: {
      title: 'Оновлення застосунків',
      lead: 'Інформація про релізи застосунків FUNTHA Network.',
      refresh: 'Оновити статус',
      loading: 'Завантаження інформації про реліз…',
      development: 'У розробці · Стабільний реліз недоступний',
      error: 'Інформація про реліз тимчасово недоступна.',
      published: 'Опубліковано',
      view: 'Переглянути релізи'
    }
  };

  function init() {
    const grid = document.getElementById('appUpdatesGrid');
    const refresh = document.getElementById('refreshAppUpdates');
    if (!grid || !refresh) return;
    const apps = window.NETWORK_APPS || [];
    const states = new Map(apps.map(app => [app.id, { status: 'loading' }]));
    let requestNumber = 0;

    function render() {
      const lang = document.documentElement.lang === 'uk' ? 'uk' : 'en';
      const t = labels[lang];
      document.getElementById('appUpdatesTitle').textContent = t.title;
      document.getElementById('appUpdatesLead').textContent = t.lead;
      refresh.textContent = t.refresh;
      const cards = apps.map(app => {
        const state = states.get(app.id);
        const card = document.createElement('article');
        card.className = 'app-update-card';
        const title = document.createElement('h3');
        title.textContent = app.name;
        card.append(title);
        const status = document.createElement('p');
        if (state.status === 'ready') {
          status.textContent = state.release.tag_name;
          card.append(status);
          if (state.release.published_at) {
            const date = new Date(state.release.published_at);
            if (!Number.isNaN(date.getTime())) {
              const time = document.createElement('time');
              time.dateTime = date.toISOString();
              time.textContent = t.published + ': ' + new Intl.DateTimeFormat(lang, { dateStyle: 'medium' }).format(date);
              card.append(time);
            }
          }
          const notes = String(state.release.body || '').trim();
          if (notes) {
            const summary = document.createElement('p');
            summary.textContent = notes.length > 360 ? notes.slice(0, 360) + '…' : notes;
            card.append(summary);
          }
          const link = document.createElement('a');
          link.href = 'https://github.com/' + app.repo + '/releases';
          link.textContent = t.view;
          card.append(link);
        } else {
          status.textContent = t[state.status] || t.error;
          card.append(status);
        }
        return card;
      });
      grid.replaceChildren(...cards);
    }

    async function load() {
      const current = ++requestNumber;
      apps.forEach(app => states.set(app.id, { status: 'loading' }));
      render();
      await Promise.all(apps.map(async app => {
        let state;
        try {
          const response = await fetch('https://api.github.com/repos/' + app.repo + '/releases/latest', {
            headers: { Accept: 'application/vnd.github+json' },
            cache: 'no-store'
          });
          if (response.status === 404) {
            state = { status: 'development' };
          } else {
            if (!response.ok) throw new Error('Release request failed');
            const release = await response.json();
            if (!release.tag_name || release.draft || release.prerelease) {
              state = { status: 'development' };
            } else {
              state = { status: 'ready', release };
            }
          }
        } catch {
          state = { status: 'error' };
        }
        if (current === requestNumber) {
          states.set(app.id, state);
          render();
        }
      }));
    }

    refresh.addEventListener('click', () => { void load(); });
    new MutationObserver(render).observe(document.documentElement, {
      attributes: true, attributeFilter: ['lang']
    });
    void load();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
