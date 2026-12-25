const languageButtons = document.querySelectorAll('[data-lang]');
    const themeToggle = document.getElementById('themeToggle');
    const pageTitle = {
      uk: 'FUNTHA Network — Launcher, BinderGTAV та AI Helper',
      en: 'FUNTHA Network — Gaming Platform | Launcher, BinderGTAV & AI Helper'
    };
    const pageDescription = {
      uk: 'FUNTHA Network — ігрова платформа з FUNTHA Launcher, BinderGTAV та AI Helper для GTA V Legacy, Enhanced і RAGE MP.',
      en: 'FUNTHA Network is a gaming platform featuring FUNTHA Launcher, BinderGTAV and AI Helper for GTA V Legacy, Enhanced and RAGE MP.'
    };
    let currentLanguage = 'uk';
    let launcherReleaseState = { status: 'loading', release: null, asset: null, detail: '' };
    const releaseOwner = String(window.FUNTHA_CONFIG?.launcherOwner || 'funtha');
    const releaseRepo = String(window.FUNTHA_CONFIG?.launcherRepo || 'Launcher');
    const launcherReleaseApi = window.FUNTHA_CONFIG?.launcherReleaseApi || `https://api.github.com/repos/${encodeURIComponent(releaseOwner)}/${encodeURIComponent(releaseRepo)}/releases/latest`;
    const expectedAssetPathPrefix = `/${releaseOwner}/${releaseRepo}/releases/download/`.toLowerCase();
    const downloadMessages = {
      uk: {
        loadingStatus: 'Перевіряємо реліз…', loadingDescription: 'Перевіряємо наявність останнього стабільного інсталятора для Windows x64.',
        readyStatus: 'Офіційний реліз доступний', readyDescription: 'Знайдено останній стабільний реліз FUNTHA Network Launcher. Натисни кнопку, щоб завантажити інсталятор без переходу на GitHub.',
        waitingStatus: 'Реліз ще не опубліковано', waitingDescription: 'Перший офіційний реліз Launcher ще не опублікований. Коли інсталятор з’явиться у релізах, кнопка завантаження активується автоматично.',
        noInstallerStatus: 'Інсталятор не знайдено', noInstallerDescription: 'Реліз знайдено, але в ньому немає Windows Setup (.exe або .msi). Щоб не завантажити портативний файл замість інсталятора, кнопка вимкнена.',
        unverifiedStatus: 'Не вдалося перевірити файл', unverifiedDescription: 'Інсталятор знайдено, але GitHub не надав коректний розмір або SHA-256 для перевірки релізу. Завантаження вимкнено.',
        errorStatus: 'Не вдалося перевірити реліз', errorDescription: 'Не вдалося отримати дані з офіційного джерела. Перевір підключення та спробуй ще раз.',
        buttonLoading: 'Перевіряємо…', buttonReady: 'Завантажити Launcher', buttonUnavailable: 'Ще недоступно', retry: 'Перевірити ще раз',
        version: 'Версія', file: 'Файл', direct: 'Офіційне джерело · Windows x64 · пряме завантаження', date: 'Опубліковано'
      },
      en: {
        loadingStatus: 'Checking release…', loadingDescription: 'Checking for the latest stable Windows x64 installer.',
        readyStatus: 'Official release available', readyDescription: 'The latest stable FUNTHA Network Launcher release is available. Press the button to download the installer without opening GitHub.',
        waitingStatus: 'Release not published yet', waitingDescription: 'The first official Launcher release has not been published yet. The download button will activate automatically when an installer is attached to a release.',
        noInstallerStatus: 'Installer not found', noInstallerDescription: 'A release exists, but it does not contain a Windows Setup (.exe or .msi) asset. The button is disabled to avoid downloading a portable app instead of an installer.',
        unverifiedStatus: 'Installer could not be verified', unverifiedDescription: 'An installer was found, but GitHub did not provide a valid file size or SHA-256 digest. The download is disabled.',
        errorStatus: 'Could not check release', errorDescription: 'The official release source could not be reached. Check your connection and try again.',
        buttonLoading: 'Checking…', buttonReady: 'Download Launcher', buttonUnavailable: 'Not available yet', retry: 'Check again',
        version: 'Version', file: 'File', direct: 'Official source · Windows x64 · direct download', date: 'Published'
      }
    };

    function setLanguage(lang, save = true) {
      currentLanguage = lang === 'en' ? 'en' : 'uk';
      document.documentElement.lang = currentLanguage;
      document.querySelectorAll('[data-ua][data-en]').forEach((node) => {
        node.innerHTML = node.dataset[currentLanguage === 'uk' ? 'ua' : 'en'];
      });
      languageButtons.forEach((button) => {
        const selected = button.dataset.lang === currentLanguage;
        button.classList.toggle('selected', selected);
        button.setAttribute('aria-pressed', selected ? 'true' : 'false');
      });
      document.title = pageTitle[currentLanguage];
      const description = document.querySelector('meta[name="description"]');
      if (description) description.content = pageDescription[currentLanguage];
      const ogTitle = document.querySelector('meta[property="og:title"]');
      const ogDescription = document.querySelector('meta[property="og:description"]');
      const twitterTitle = document.querySelector('meta[name="twitter:title"]');
      const twitterDescription = document.querySelector('meta[name="twitter:description"]');
      if (ogTitle) ogTitle.content = pageTitle[currentLanguage];
      if (ogDescription) ogDescription.content = pageDescription[currentLanguage];
      if (twitterTitle) twitterTitle.content = pageTitle[currentLanguage];
      if (twitterDescription) twitterDescription.content = pageDescription[currentLanguage];
      renderLauncherDownloadState();
      if (themeToggle) {
        themeToggle.title = currentLanguage === 'uk' ? 'Перемкнути тему' : 'Toggle theme';
        themeToggle.setAttribute('aria-label', themeToggle.title);
      }
      const menuButton = document.getElementById('mobileMenu');
      if (menuButton) menuButton.setAttribute('aria-label', currentLanguage === 'uk' ? 'Відкрити меню' : 'Open menu');
      if (save) {
        try { localStorage.setItem('funtha-language', currentLanguage); } catch (_) {}
      }
    }

    function setTheme(theme, save = true) {
      const selectedTheme = theme === 'light' ? 'light' : 'dark';
      document.body.dataset.theme = selectedTheme;
      document.documentElement.style.colorScheme = selectedTheme;
      const brandImage = document.querySelector('.brand img');
      if (brandImage) {
        const alternateLogo = selectedTheme === 'light' ? brandImage.dataset.lightSrc : brandImage.dataset.darkSrc;
        if (alternateLogo) brandImage.src = alternateLogo;
      }
      if (themeToggle) {
        themeToggle.innerHTML = selectedTheme === 'dark' ? '<span aria-hidden="true">☼</span>' : '<span aria-hidden="true">☾</span>';
        const label = currentLanguage === 'uk' ? (selectedTheme === 'dark' ? 'Увімкнути світлу тему' : 'Увімкнути темну тему') : (selectedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
        themeToggle.title = label;
        themeToggle.setAttribute('aria-label', label);
      }
      if (save) {
        try { localStorage.setItem('funtha-theme', selectedTheme); } catch (_) {}
      }
    }

    function formatReleaseSize(bytes) {
      if (!Number.isFinite(bytes) || bytes < 0) return '';
      const units = ['B', 'KB', 'MB', 'GB'];
      let value = bytes, unit = 0;
      while (value >= 1024 && unit < units.length - 1) { value /= 1024; unit++; }
      return `${value.toFixed(unit === 0 ? 0 : 1)} ${units[unit]}`;
    }

    function formatReleaseDate(value) {
      if (!value) return '';
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) return '';
      return new Intl.DateTimeFormat(currentLanguage === 'uk' ? 'uk-UA' : 'en-GB', { year: 'numeric', month: 'short', day: 'numeric' }).format(date);
    }

    function renderLauncherDownloadState() {
      const statusNode = document.getElementById('launcherReleaseStatus');
      const versionNode = document.getElementById('launcherReleaseVersion');
      const descriptionNode = document.getElementById('launcherReleaseDescription');
      const metaNode = document.getElementById('launcherReleaseMeta');
      const dateNode = document.getElementById('launcherReleaseDate');
      const sizeNode = document.getElementById('launcherReleaseSize');
      const assetNameNode = document.getElementById('launcherAssetName');
      const button = document.getElementById('launcherDownloadButton');
      const buttonText = document.getElementById('launcherDownloadButtonText');
      const retry = document.getElementById('launcherReleaseRetry');
      const directNote = document.querySelector('.download-direct-note');
      if (!statusNode || !button || !buttonText) return;
      const t = downloadMessages[currentLanguage];
      const s = launcherReleaseState;
      const states = {
        loading: ['is-loading', t.loadingStatus, t.loadingDescription, t.buttonLoading],
        ready: ['is-ready', t.readyStatus, t.readyDescription, t.buttonReady],
        waiting: ['is-waiting', t.waitingStatus, t.waitingDescription, t.buttonUnavailable],
        noInstaller: ['is-error', t.noInstallerStatus, t.noInstallerDescription, t.buttonUnavailable],
        unverified: ['is-error', t.unverifiedStatus, t.unverifiedDescription, t.buttonUnavailable],
        error: ['is-error', t.errorStatus, t.errorDescription, t.buttonUnavailable]
      };
      const view = states[s.status] || states.error;
      statusNode.className = `download-status ${view[0]}`;
      statusNode.textContent = view[1];
      if (descriptionNode) descriptionNode.textContent = view[2];
      versionNode.textContent = s.release?.tag_name ? `${t.version}: ${s.release.tag_name}` : '—';
      const hasRelease = Boolean(s.release);
      metaNode.hidden = !hasRelease;
      if (hasRelease) {
        dateNode.textContent = s.release.published_at ? `${t.date}: ${formatReleaseDate(s.release.published_at)}` : '';
        sizeNode.textContent = s.asset?.size ? formatReleaseSize(s.asset.size) : '';
      } else {
        dateNode.textContent = '';
        sizeNode.textContent = '';
      }
      assetNameNode.hidden = !s.asset;
      assetNameNode.textContent = s.asset ? `${t.file}: ${s.asset.name}` : '';
      buttonText.textContent = view[3];
      if (s.status === 'ready' && s.asset?.browser_download_url) {
        button.href = s.asset.browser_download_url;
        button.setAttribute('download', s.asset.name);
        button.removeAttribute('aria-disabled');
        button.removeAttribute('tabindex');
        button.classList.remove('is-disabled');
      } else {
        button.removeAttribute('href');
        button.removeAttribute('download');
        button.setAttribute('aria-disabled', 'true');
        button.setAttribute('tabindex', '-1');
        button.classList.add('is-disabled');
      }
      if (retry) retry.textContent = t.retry;
      if (directNote) directNote.textContent = t.direct;
    }

    async function loadLatestLauncherRelease() {
      launcherReleaseState = { status: 'loading', release: null, asset: null, detail: '' };
      renderLauncherDownloadState();
      const retry = document.getElementById('launcherReleaseRetry');
      if (retry) retry.disabled = true;
      try {
        const response = await fetch(launcherReleaseApi, {
          method: 'GET',
          headers: { 'Accept': 'application/vnd.github+json' },
          cache: 'no-store'
        });
        if (response.status === 404) {
          launcherReleaseState = { status: 'waiting', release: null, asset: null, detail: 'no-published-release' };
          return;
        }
        if (!response.ok) throw new Error(`Release API returned HTTP ${response.status}`);
        const release = await response.json();
        if (release.draft || release.prerelease || !release.published_at) {
          launcherReleaseState = { status: 'waiting', release: null, asset: null, detail: 'release-is-not-stable' };
          return;
        }
        const assets = Array.isArray(release.assets) ? release.assets : [];
        const installers = assets.filter((asset) => {
          const name = String(asset.name || '').toLowerCase();
          return asset.state === 'uploaded' && /(setup|installer|install)/i.test(name) && /\.(exe|msi)$/i.test(name) && typeof asset.browser_download_url === 'string';
        });
        let installer = null;
        if (installers.length === 1) installer = installers[0];
        else if (installers.length > 1) {
          const x64 = installers.filter((asset) => /(x64|win64|windows[-_ ]?64|amd64)/i.test(asset.name));
          if (x64.length === 1) installer = x64[0];
        }
        if (installer) {
          const digest = String(installer.digest || '').trim().toLowerCase();
          const hasValidDigest = /^sha256:[a-f0-9]{64}$/.test(digest);
          const hasValidSize = Number.isSafeInteger(Number(installer.size)) && Number(installer.size) > 0;
          if (!hasValidDigest || !hasValidSize) {
            launcherReleaseState = { status: 'unverified', release, asset: null, detail: 'missing-github-asset-digest-or-size' };
            return;
          }
          const directUrl = new URL(installer.browser_download_url);
          if (directUrl.protocol !== 'https:' || directUrl.hostname !== 'github.com' || !directUrl.pathname.toLowerCase().startsWith(expectedAssetPathPrefix)) {
            throw new Error('Unexpected release asset URL; refusing to expose it as a download.');
          }
          launcherReleaseState = { status: 'ready', release, asset: installer, detail: '' };
        } else {
          launcherReleaseState = { status: 'noInstaller', release, asset: null, detail: 'missing-windows-setup-asset' };
        }
      } catch (error) {
        launcherReleaseState = { status: 'error', release: null, asset: null, detail: String(error?.message || error) };
      } finally {
        renderLauncherDownloadState();
        if (retry) retry.disabled = false;
      }
    }

    const launcherDownloadButton = document.getElementById('launcherDownloadButton');
    if (launcherDownloadButton) {
      launcherDownloadButton.addEventListener('click', (event) => {
        if (launcherReleaseState.status !== 'ready' || !launcherReleaseState.asset) {
          event.preventDefault();
          return;
        }
        // The link points straight to the uploaded release asset, not to the GitHub release page.
      });
    }
    const launcherReleaseRetry = document.getElementById('launcherReleaseRetry');
    if (launcherReleaseRetry) launcherReleaseRetry.addEventListener('click', loadLatestLauncherRelease);

    languageButtons.forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
    if (themeToggle) themeToggle.addEventListener('click', () => setTheme(document.body.dataset.theme === 'light' ? 'dark' : 'light'));

    const menuButton = document.getElementById('mobileMenu');
    const nav = document.getElementById('mainNav');
    if (menuButton && nav) {
      menuButton.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        menuButton.setAttribute('aria-expanded', String(isOpen));
      });
      nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
      }));
    }

    // Smooth in-page navigation with a gentle ease curve and space for the fixed header.
    let smoothScrollFrame = 0;
    function animateScrollTo(target) {
      const headerHeight = parseFloat(getComputedStyle(document.body).getPropertyValue('--site-header-height')) || 76;
      const rawTargetY = target.getBoundingClientRect().top + window.scrollY - headerHeight - 18;
      const maxScrollY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const targetY = Math.min(maxScrollY, Math.max(0, rawTargetY));
      const startY = window.scrollY;
      const distance = targetY - startY;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(distance) < 3) {
        window.scrollTo(0, targetY);
        return;
      }
      if (smoothScrollFrame) cancelAnimationFrame(smoothScrollFrame);
      const duration = Math.min(1150, Math.max(650, Math.abs(distance) * 0.42));
      let startTime = null;
      const easeInOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const step = (now) => {
        if (startTime === null) startTime = now;
        const progress = Math.min(1, (now - startTime) / duration);
        window.scrollTo(0, startY + distance * easeInOutCubic(progress));
        if (progress < 1) smoothScrollFrame = requestAnimationFrame(step);
        else smoothScrollFrame = 0;
      };
      smoothScrollFrame = requestAnimationFrame(step);
    }

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (event) => {
        const href = link.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.getElementById(href.slice(1));
        if (!target) return;
        event.preventDefault();
        if (window.location.hash !== href) history.pushState(null, '', href);
        animateScrollTo(target);
      });
    });

    const interruptSmoothScroll = () => {
      if (smoothScrollFrame) cancelAnimationFrame(smoothScrollFrame);
      smoothScrollFrame = 0;
    };
    window.addEventListener('wheel', interruptSmoothScroll, { passive: true });
    window.addEventListener('touchstart', interruptSmoothScroll, { passive: true });
    window.addEventListener('keydown', (event) => {
      if (['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' '].includes(event.key)) interruptSmoothScroll();
    });

    // Keep the active navigation item in sync while the visitor scrolls the page.
    const sectionLinks = Array.from(document.querySelectorAll('#mainNav a[href^="#"]'));
    const linkedSections = sectionLinks
      .map((link) => ({ link, section: document.getElementById(link.getAttribute('href').slice(1)) }))
      .filter((item) => item.section)
      .sort((a, b) => a.section.getBoundingClientRect().top - b.section.getBoundingClientRect().top);

    function setActiveNavigation(sectionId) {
      sectionLinks.forEach((link) => {
        const active = link.getAttribute('href') === `#${sectionId}`;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }

    let navScrollTicking = false;
    function updateActiveNavigationFromScroll() {
      if (navScrollTicking || !linkedSections.length) return;
      navScrollTicking = true;
      requestAnimationFrame(() => {
        const headerHeight = parseFloat(getComputedStyle(document.body).getPropertyValue('--site-header-height')) || 76;
        const activationLine = window.scrollY + headerHeight + 105;
        let currentSection = linkedSections[0].section;
        for (const item of linkedSections) {
          const sectionTop = item.section.getBoundingClientRect().top + window.scrollY;
          if (sectionTop <= activationLine) currentSection = item.section;
          else break;
        }
        setActiveNavigation(currentSection.id);
        navScrollTicking = false;
      });
    }
    window.addEventListener('scroll', updateActiveNavigationFromScroll, { passive: true });
    window.addEventListener('resize', updateActiveNavigationFromScroll);
    window.addEventListener('hashchange', updateActiveNavigationFromScroll);
    updateActiveNavigationFromScroll();

    let savedLanguage = 'uk';
    let savedTheme = 'dark';
    try {
      savedLanguage = localStorage.getItem('funtha-language') || 'uk';
      savedTheme = localStorage.getItem('funtha-theme') || 'dark';
    } catch (_) {}
    setLanguage(savedLanguage, false);
    setTheme(savedTheme, false);
    loadLatestLauncherRelease();
