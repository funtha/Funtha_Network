(() => {
  'use strict';

  const LANGUAGE_KEY = 'binder.website.language.v1';
  const RELEASE_CACHE_KEY = 'binder.website.latest-release.v1';
  const RELEASE_CACHE_MS = 5 * 60 * 1000;
  const config = window.BINDER_CONFIG || {};
  const $ = (selector) => document.querySelector(selector);

  const translations = {
    en: {
      navFeatures:'Features',navAIHelper:'AI Helper',navCompatibility:'Compatibility',navDownload:'Download',navFaq:'FAQ',getBinder:'Get Binder',
      heroEyebrow:'GTA V · RAGE MP · WINDOWS',heroTitle:'Your game commands.<br><span>One Binder.</span>',heroLead:'Keep your GTA V profiles, projects and hotkeys organised. Switch between Legacy and Enhanced, and send your saved text only when the matching game window is active.',downloadNow:'Download Binder',exploreFeatures:'Explore features',stableRelease:'Official Windows app',windowsOnly:'Windows 10/11 · x64',
      previewHome:'Home',previewProjects:'Projects',previewBinds:'Binds',previewSettings:'Settings',previewReady:'Profiles ready to configure',previewDashboard:'DASHBOARD',previewWelcome:'Welcome to Binder',previewDescription:'Your workspace is ready.',previewProfile:'ACTIVE PROFILE',previewShortcuts:'GLOBAL SHORTCUTS',previewConfigured:'Configured',previewDetection:'Game detection',previewDetectionText:'GTA V Legacy / Enhanced · RAGE MP',chipHotkeys:'HOTKEYS',chipInstant:'Ready when you are',chipStatus:'STATUS',chipProtected:'Game-window check',
      featuresEyebrow:'MADE FOR YOUR WORKFLOW',featuresTitle:'Everything in its place.',featuresLead:'A focused desktop companion for managing the commands and profiles you use in GTA V and RAGE MP.',
      featureProfilesTitle:'Profiles by project',featureProfilesText:'Keep separate profiles for countries, servers and GTA V editions. Switch projects without mixing their binds.',featureHotkeysTitle:'Global hotkeys',featureHotkeysText:'Assign key combinations to saved text. Binder checks shortcut conflicts and monitors registration health.',featureDetectionTitle:'Game detection',featureDetectionText:'Detects GTA V Legacy and Enhanced processes, with separate RAGE MP diagnostics and project matching.',featureDeliveryTitle:'Controlled text delivery',featureDeliveryText:'Choose fast clipboard paste or simulated typing. Sending is restricted to the matching GTA edition in the foreground.',featureBackupTitle:'Import & backup',featureBackupText:'Export and import .binder profiles, with backup and restore support for your saved configuration.',featureTrayTitle:'Quiet in the tray',featureTrayText:'Keep Binder out of the way. Minimise it to the Windows system tray and bring it back when needed.',deliveryPaste:'Fast paste',deliveryTyping:'Unicode typing',trayPreviewText:'System tray',
      aiHelperEyebrow:'ANOTHER FUNTHA NETWORK PROJECT',aiHelperTitle:'AI Helper',aiHelperLead:'An upcoming project focused on search and helping people find useful information. Its exact features are still being shaped.',aiHelperKicker:'FUNTHA NETWORK · UPCOMING PROJECT',aiHelperCardTitle:'Search-focused assistance',aiHelperCardText:'AI Helper is being developed around search. We will share more about its capabilities and how it will work as the project takes shape.',aiHelperStatus:'IN DEVELOPMENT',
      compatEyebrow:'BUILT FOR WINDOWS',compatTitle:'Ready for your GTA V setup.',compatLead:'Binder is a Windows desktop app designed around GTA V Legacy, GTA V Enhanced and RAGE MP workflows.',compatNote:'Binder manages profiles and input shortcuts. It does not install, patch or downgrade GTA V. Server support for each game edition should be confirmed with the server operator.',compatMatrix:'COMPATIBILITY',compatStable:'Supported targets',compatWindows:'64-bit desktop',compatRage:'Client and session diagnostics',compatFootnote:'Game edition and server support may differ. Choose the matching profile in Binder.',
      downloadEyebrow:'GET THE OFFICIAL BUILD',downloadTitle:'Bring your setup together.',downloadLead:'Get the official Windows installer for a first install or manual repair. Binder uses a separate verified update package for in-app updates.',officialBadge:'OFFICIAL',windowsX64:'Windows · x64',releaseLoading:'Checking for the latest Binder version…',latestVersion:'LATEST VERSION',releaseWaiting:'The latest version information will appear here automatically.',downloadInstaller:'Download Windows installer',downloadDisclaimer:'Use the website installer for a first installation or manual repair. For normal updates, use the update prompt inside Binder.',setupStatusLabel:'Windows installer',updateStatusLabel:'In-app update package',manifestStatusLabel:'Stable update channel',setupDigestLabel:'Installer SHA-256',updateDigestLabel:'Update package SHA-256',refreshUpdateStatus:'Refresh status',installEyebrow:'FIRST INSTALLATION',installTitle:'Install Binder in three steps',installLead:'The website provides the Setup installer. The separate Update package is used only by Binder.',installStep1Title:'Download the Windows installer',installStep1Text:'Use the Download installer button above.',installStep2Title:'Open the downloaded file',installStep2Text:'Run Binder-Windows-x64-Setup.exe.',installStep3Title:'Complete setup',installStep3Text:'Follow the installer prompts, then launch Binder.',installExistingTitle:'Already have Binder?',installExistingText:'Open Binder and use its built-in update prompt. Use the website installer only for a first installation or manual repair.',languageDescription:'Choose the language used across this website. You can change it at any time.',
      faqEyebrow:'GOOD TO KNOW',faqTitle:'Questions, answered.',faqLead:'A few things to know before installing Binder.',faqQ1:'What is Binder?',faqA1:'Binder is a Windows desktop profile and hotkey manager for GTA V Legacy, GTA V Enhanced and RAGE MP. It helps organise saved text commands by project and game edition.',faqQ2:'Does Binder modify GTA V files?',faqA2:'No. Binder does not install, patch or downgrade GTA V. It manages local profiles and sends configured text only when the matching GTA V edition is the active foreground window.',faqQ3:'Can I use the same profile for Legacy and Enhanced?',faqA3:'Binder keeps separate profile targets for GTA V Legacy and Enhanced. Select the matching edition and project so that binds are not mixed between profiles.',faqQ4:'Will my profiles be deleted when Binder updates?',faqA4:'The current release keeps the existing application identifier and profile storage location. Still, export a .binder backup before installing any update.',faqQ5:'How will automatic updates work?',faqA5:'The website downloads the Setup package for first-time installation or manual repair. Inside Binder, the updater checks for a verified Update package, checks its SHA-256 and version, then waits for you to choose Apply update. It does not launch the Setup installer.',
      languagePrivacy:'The suggested language uses your public IP address to estimate your country only. The site does not request GPS or exact location.',
      footerLine:"BinderGTAV is part of FUNTHA Network. Use responsibly and follow your server's rules.",footerAIHelper:'AI Helper',footerFaq:'FAQ',footerVersion:'BinderGTAV · Windows x64',languageSaved:'YOUR CHOICE IS SAVED ON THIS DEVICE',
      noRepo:'The update source is not configured yet.',noRelease:'No published release was found.',releaseError:'Could not load the latest version information. Please try again later.',downloadMissing:'The latest release is missing Binder-Windows-x64-Setup.exe. The download is unavailable until the release is complete.',setupReady:'Windows installer is available',updateReady:'In-app update package is available',updateMissing:'Warning: the in-app update package is missing from this release.',setupMissing:'The Windows installer is missing from this release.',releasePublished:'Published',recommended:'Suggested for your region',manualChoice:'Choose your language'
    },
    uk: {
      navFeatures:'Можливості',navAIHelper:'AI Helper',navCompatibility:'Сумісність',navDownload:'Завантажити',navFaq:'Питання',getBinder:'Завантажити Binder',
      heroEyebrow:'GTA V · RAGE MP · WINDOWS',heroTitle:'Твої ігрові команди.<br><span>В одному Binder.</span>',heroLead:'Керуй профілями GTA V, проєктами та гарячими клавішами в одному місці. Перемикайся між Legacy та Enhanced, а збережений текст надсилай лише коли активне відповідне вікно гри.',downloadNow:'Завантажити Binder',exploreFeatures:'Можливості програми',stableRelease:'Офіційний застосунок Windows',windowsOnly:'Windows 10/11 · x64',
      previewHome:'Головна',previewProjects:'Проєкти',previewBinds:'Бінди',previewSettings:'Налаштування',previewReady:'Профілі готові до налаштування',previewDashboard:'ГОЛОВНА',previewWelcome:'Вітаємо в Binder',previewDescription:'Твій робочий простір готовий.',previewProfile:'АКТИВНИЙ ПРОФІЛЬ',previewShortcuts:'ГЛОБАЛЬНІ КЛАВІШІ',previewConfigured:'Налаштовано',previewDetection:'Виявлення гри',previewDetectionText:'GTA V Legacy / Enhanced · RAGE MP',chipHotkeys:'ГАРЯЧІ КЛАВІШІ',chipInstant:'Готові до роботи',chipStatus:'СТАН',chipProtected:'Перевірка вікна гри',
      featuresEyebrow:'ДЛЯ ТВОГО ІГРОВОГО ПРОЦЕСУ',featuresTitle:'Усе на своїх місцях.',featuresLead:'Зручний помічник для керування командами та профілями, які ти використовуєш у GTA V та RAGE MP.',
      featureProfilesTitle:'Профілі за проєктами',featureProfilesText:'Окремі профілі для країн, серверів та редакцій GTA V. Перемикай проєкти, не змішуючи їхні біни.',featureHotkeysTitle:'Глобальні гарячі клавіші',featureHotkeysText:'Призначай комбінації клавіш для збереженого тексту. Binder перевіряє конфлікти та стан реєстрації клавіш.',featureDetectionTitle:'Виявлення гри',featureDetectionText:'Виявляє процеси GTA V Legacy та Enhanced, окремо перевіряє RAGE MP і зіставляє проєкт.',featureDeliveryTitle:'Контроль надсилання тексту',featureDeliveryText:'Обирай швидку вставку з буфера або посимвольне введення. Надсилання дозволене лише у відповідне активне вікно GTA.',featureBackupTitle:'Імпорт і резервні копії',featureBackupText:'Експортуй та імпортуй профілі .binder, створюй резервні копії й відновлюй свої налаштування.',featureTrayTitle:'Працює з трея',featureTrayText:'Згорни Binder у системний трей Windows і повертай програму на екран, коли вона потрібна.',deliveryPaste:'Швидка вставка',deliveryTyping:'Unicode-введення',trayPreviewText:'Системний трей',
      aiHelperEyebrow:'ЩЕ ОДИН ПРОЄКТ FUNTHA NETWORK',aiHelperTitle:'AI Helper',aiHelperLead:'Майбутній проєкт із фокусом на пошук і допомогу в знаходженні потрібної інформації. Його точні можливості ще формуються.',aiHelperKicker:'FUNTHA NETWORK · МАЙБУТНІЙ ПРОЄКТ',aiHelperCardTitle:'Помічник із пошуком',aiHelperCardText:'AI Helper розробляється навколо пошуку. Більше про його можливості та принцип роботи розповімо, коли проєкт набуде чіткіших обрисів.',aiHelperStatus:'У РОЗРОБЦІ',
      compatEyebrow:'СТВОРЕНО ДЛЯ WINDOWS',compatTitle:'Готовий до твого налаштування GTA V.',compatLead:'Binder — настільна програма для Windows, створена для роботи з GTA V Legacy, GTA V Enhanced та RAGE MP.',compatNote:'Binder керує профілями та комбінаціями клавіш. Програма не встановлює, не патчить і не знижує версію GTA V. Підтримку конкретної редакції гри на сервері потрібно уточнити в адміністрації сервера.',compatMatrix:'СУМІСНІСТЬ',compatStable:'Підтримувані цілі',compatWindows:'64-бітна система',compatRage:'Діагностика клієнта та сесії',compatFootnote:'Редакція гри та підтримка сервера можуть відрізнятися. Обери відповідний профіль у Binder.',
      downloadEyebrow:'ОФІЦІЙНА ВЕРСІЯ',downloadTitle:'Усе необхідне — в одному місці.',downloadLead:'Завантаж офіційний інсталятор Windows для першого встановлення або ручного відновлення. Для оновлення всередині Binder використовується окремий перевірений пакет.',officialBadge:'ОФІЦІЙНО',windowsX64:'Windows · x64',releaseLoading:'Перевірка останньої версії Binder…',latestVersion:'ОСТАННЯ ВЕРСІЯ',releaseWaiting:'Інформація про останню версію з’явиться тут автоматично.',downloadInstaller:'Завантажити інсталятор Windows',downloadDisclaimer:'Використовуй інсталятор із сайту для першого встановлення або ручного відновлення. Для звичайного оновлення скористайся запитом усередині Binder.',setupStatusLabel:'Інсталятор Windows',updateStatusLabel:'Пакет оновлення в програмі',manifestStatusLabel:'Канал стабільних оновлень',setupDigestLabel:'SHA-256 інсталятора',updateDigestLabel:'SHA-256 пакета оновлення',refreshUpdateStatus:'Оновити перевірку',installEyebrow:'ПЕРШЕ ВСТАНОВЛЕННЯ',installTitle:'Встанови Binder за три кроки',installLead:'На сайті доступний інсталятор Setup. Окремий пакет Update використовується лише самою програмою Binder.',installStep1Title:'Завантаж інсталятор Windows',installStep1Text:'Натисни кнопку завантаження вище.',installStep2Title:'Відкрий завантажений файл',installStep2Text:'Запусти Binder-Windows-x64-Setup.exe.',installStep3Title:'Заверши встановлення',installStep3Text:'Виконай кроки інсталятора, а потім запусти Binder.',installExistingTitle:'Binder уже встановлено?',installExistingText:'Відкрий Binder і скористайся вбудованим запитом на оновлення. Інсталятор із сайту потрібен лише для першого встановлення або ручного відновлення.',languageDescription:'Обери мову цього сайту. Її можна змінити будь-коли.',
      faqEyebrow:'КОРИСНО ЗНАТИ',faqTitle:'Відповіді на запитання.',faqLead:'Кілька важливих речей перед встановленням Binder.',faqQ1:'Що таке Binder?',faqA1:'Binder — настільна програма для Windows для керування профілями та гарячими клавішами в GTA V Legacy, GTA V Enhanced і RAGE MP. Вона допомагає впорядкувати збережені текстові команди за проєктами та редакціями гри.',faqQ2:'Чи змінює Binder файли GTA V?',faqA2:'Ні. Binder не встановлює, не патчить і не знижує версію GTA V. Програма керує локальними профілями та надсилає налаштований текст лише тоді, коли відповідна редакція GTA V є активним вікном.',faqQ3:'Чи можна використовувати один профіль для Legacy та Enhanced?',faqA3:'Binder зберігає окремі цілі профілю для GTA V Legacy та Enhanced. Обирай відповідну редакцію та проєкт, щоб біни не змішувалися між профілями.',faqQ4:'Чи зникнуть мої профілі після оновлення Binder?',faqA4:'Поточний реліз зберігає наявний ідентифікатор програми та розташування даних профілів. Проте перед кожним оновленням радимо експортувати резервну копію .binder.',faqQ5:'Як працюватимуть автоматичні оновлення?',faqA5:'Сайт завантажує Setup для першого встановлення або ручного відновлення. Усередині Binder програма перевіряє наявність перевіреного пакета Update, звіряє SHA-256 і версію, а потім чекає на твоє підтвердження «Застосувати оновлення». Звичайний Setup для цього не запускається.',
      languagePrivacy:'Рекомендована мова визначається лише за країною, приблизно встановленою за вашою публічною IP-адресою. Сайт не запитує GPS або точне місцезнаходження.',
      footerLine:'BinderGTAV — частина FUNTHA Network. Користуйся відповідально та дотримуйся правил свого сервера.',footerAIHelper:'AI Helper', footerFaq:'Питання',footerVersion:'BinderGTAV · Windows x64',languageSaved:'ТВІЙ ВИБІР ЗБЕРЕЖЕНО НА ЦЬОМУ ПРИСТРОЇ',
      noRepo:'Джерело оновлень ще не налаштовано.',noRelease:'Опублікованих релізів не знайдено.',releaseError:'Не вдалося завантажити інформацію про останню версію. Спробуй пізніше.',downloadMissing:'У найновішому релізі немає Binder-Windows-x64-Setup.exe. Завантаження буде доступне після завершення релізу.',setupReady:'Інсталятор Windows доступний',updateReady:'Пакет оновлення Binder доступний',updateMissing:'Увага: у цьому релізі немає пакета оновлення Binder.',setupMissing:'У цьому релізі немає інсталятора Windows.',releasePublished:'Опубліковано',recommended:'Рекомендовано для твого регіону',manualChoice:'Обери мову'
    }
  };

  let language = 'en';
  let suggestedLanguage = 'en';
  let suggestionReady = false;
  let latestReleaseData = null;
  let latestRepositoryData = null;
  let latestManifestData = null;

  function safeGet(key) { try { return localStorage.getItem(key); } catch { return null; } }
  function safeSet(key, value) { try { localStorage.setItem(key, value); } catch { /* Storage can be disabled. */ } }
  function getConfiguredRepository() {
    const owner = String(config.githubOwner || '').trim();
    const repo = String(config.githubRepo || '').trim();
    if (!owner || !repo || /YOUR_|CHANGE_ME/i.test(owner + repo)) return null;
    return { owner, repo, url: `https://github.com/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}` };
  }

  async function getSuggestedLanguage() {
    // GitHub Pages is static hosting, so country suggestion uses a country-only
    // IP lookup. The site never asks the browser for GPS or coordinates.
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 3500);
    try {
      const response = await fetch('https://ipapi.co/country/', {
        headers: { Accept: 'text/plain' },
        cache: 'no-store',
        mode: 'cors',
        signal: controller.signal
      });
      if (!response.ok) throw new Error(`Country lookup returned ${response.status}.`);
      const country = (await response.text()).trim().toUpperCase();
      if (!/^[A-Z]{2}$/.test(country)) throw new Error('Country lookup returned an invalid code.');
      return country === 'UA' ? 'uk' : 'en';
    } catch {
      // English is the safe default outside Ukraine or when the lookup is unavailable.
      return 'en';
    } finally {
      window.clearTimeout(timeoutId);
    }
  }
  function updateLanguageRecommendation() {
    document.querySelectorAll('.language-option').forEach(button => {
      button.classList.toggle('recommended', suggestionReady && button.dataset.language === suggestedLanguage);
    });
    $('#ukHint').textContent = suggestionReady && suggestedLanguage === 'uk' ? translations.uk.recommended : translations.uk.manualChoice;
    $('#enHint').textContent = suggestionReady && suggestedLanguage === 'en' ? translations.en.recommended : translations.en.manualChoice;
  }

  function updateLanguageButton() {
    const target = $('#currentLanguage');
    if (target) target.textContent = language.toUpperCase();
  }
  function applyLanguage(nextLanguage, persistChoice = true) {
    language = nextLanguage === 'uk' ? 'uk' : 'en';
    document.documentElement.lang = language;
    const dictionary = translations[language];
    document.querySelectorAll('[data-i18n]').forEach(node => {
      const key = node.getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(dictionary, key)) node.innerHTML = dictionary[key];
    });
    updateLanguageButton();
    const refreshButton = $('#refreshReleaseButton');
    if (refreshButton) refreshButton.textContent = textFor('refreshUpdateStatus');
    const setupDigestLabel = $('#setupDigestLabel');
    const updateDigestLabel = $('#updateDigestLabel');
    if (setupDigestLabel) setupDigestLabel.textContent = textFor('setupDigestLabel');
    if (updateDigestLabel) updateDigestLabel.textContent = textFor('updateDigestLabel');
    if (latestReleaseData && latestRepositoryData && latestManifestData) updateReleaseCard(latestReleaseData, latestRepositoryData, latestManifestData);
    if (persistChoice) safeSet(LANGUAGE_KEY, language);
    $('#languageOverlay').hidden = true;
    document.body.classList.remove('language-open');
    document.title = language === 'uk' ? 'FUNTHA Network — BinderGTAV · офіційний сайт' : 'FUNTHA Network — BinderGTAV · Official website';
    updateLanguageRecommendation();
  }
  function openLanguagePicker() {
    $('#languageOverlay').hidden = false;
    document.body.classList.add('language-open');
    const active = $(`.language-option[data-language="${language}"]`);
    active?.focus();
  }

  function textFor(key) { return translations[language][key] || translations.en[key] || ''; }
  function setReleaseStatus(message, state = 'idle') {
    $('#releaseStatus').textContent = message;
    $('#releaseSignal').classList.toggle('ready', state === 'ready');
  }
  function formatDate(value) {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    try { return new Intl.DateTimeFormat(language === 'uk' ? 'uk-UA' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' }).format(date); }
    catch { return date.toLocaleDateString(); }
  }
  function findReleaseAsset(assets, configuredName) {
    if (!Array.isArray(assets)) return null;
    const wanted = String(configuredName || '').trim().toLowerCase();
    if (!wanted) return null;
    return assets.find(asset => String(asset.name || '').trim().toLowerCase() === wanted) || null;
  }
  function normalizeTag(value) {
    const text = String(value || '').trim().replace(/^v/i, '');
    return /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/.test(text) ? text : '';
  }
  function validDigest(value) { return /^[a-f0-9]{64}$/i.test(String(value || '')); }
  function formatBytes(value) {
    const bytes = Number(value);
    if (!Number.isFinite(bytes) || bytes < 0) return '—';
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }
  // Binder releases stay configured through the BinderGTAV repository URL. GitHub may return the
  // canonical Funtha_Network path after its repository rename; treat only those two known paths as the same release.
  // Tag, filename, size and SHA-256 checks remain strict, and stable.json is not rewritten.
  function normalizeTrustedReleaseUrl(value) {
    let url;
    try { url = new URL(value); } catch { return ''; }
    if (url.protocol !== 'https:' || url.hostname !== 'github.com' || url.username || url.password || url.search || url.hash) return '';
    const match = url.pathname.match(/^\/funtha\/(BinderGTAV|Funtha_Network)\/releases\/(download|tag)\/(v\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?)(?:\/([^/]+))?$/);
    if (!match) return '';
    const [, , action, tag, filename] = match;
    if (action === 'tag' && filename) return '';
    if (action === 'download' && !filename) return '';
    return `https://github.com/funtha/BinderGTAV/releases/${action}/${tag}${filename ? `/${filename}` : ''}`;
  }
  function channelAsset(value, expectedName, tag) {
    if (!value || value.file !== expectedName || !validDigest(value.sha256) || !Number.isSafeInteger(Number(value.size)) || Number(value.size) < 1) return null;
    const url = normalizeTrustedReleaseUrl(value.url);
    const expectedUrl = normalizeTrustedReleaseUrl(`https://github.com/funtha/BinderGTAV/releases/download/${tag}/${expectedName}`);
    if (!url || url !== expectedUrl) return null;
    return { file: value.file, url: new URL(value.url).href, size: Number(value.size), sha256: value.sha256.toLowerCase() };
  }
  function validateStableManifest(manifest) {
    if (!manifest || manifest.schemaVersion !== 1 || manifest.channel !== 'stable') throw new Error('Stable update manifest has an unsupported schema or channel.');
    const manifestVersion = normalizeTag(manifest.version);
    const tagVersion = normalizeTag(manifest.tag);
    if (!manifestVersion || manifestVersion !== tagVersion) throw new Error('Stable update manifest version and release tag do not match.');
    const assets = manifest.assets || {};
    const tag = `v${manifestVersion}`;
    const setup = channelAsset(assets.setup, config.installerAssetName, tag);
    const update = channelAsset(assets.inAppUpdate, config.updateAssetName, tag);
    const releaseManifest = channelAsset(assets.releaseManifest, config.releaseManifestAssetName, tag);
    if (!setup || !update || !releaseManifest) throw new Error('Stable update manifest is missing a valid Setup, Update or release manifest asset.');
    let releaseUrl;
    try { releaseUrl = new URL(manifest.releaseUrl); } catch { throw new Error('Stable update manifest release URL is invalid.'); }
    const trustedReleaseUrl = normalizeTrustedReleaseUrl(releaseUrl.href);
    const expectedReleaseUrl = normalizeTrustedReleaseUrl(`https://github.com/funtha/BinderGTAV/releases/tag/${tag}`);
    if (!trustedReleaseUrl || trustedReleaseUrl !== expectedReleaseUrl) throw new Error('Stable update manifest release URL is not trusted.');
    return { version: manifestVersion, tag, releaseUrl: releaseUrl.href, setup, inAppUpdate: update, releaseManifest };
  }
  function setDigest(prefix, asset) {
    const digest = $(`#${prefix}Digest`);
    const size = $(`#${prefix}Size`);
    if (digest) digest.textContent = asset ? asset.sha256 : '—';
    if (size) size.textContent = asset ? formatBytes(asset.size) : '—';
  }
  function updateReleaseCard(release, repo, rawManifest) {
    if (!release || !release.tag_name) throw new Error(textFor('noRelease'));
    const channel = validateStableManifest(rawManifest);
    const apiVersion = normalizeTag(release.tag_name);
    if (!apiVersion || apiVersion !== channel.version) throw new Error(`Update channel mismatch: GitHub latest is ${release.tag_name}, stable manifest is ${channel.tag}.`);
    if (release.draft || release.prerelease) throw new Error('The latest GitHub release is not a stable public release.');
    const apiSetup = findReleaseAsset(release.assets, config.installerAssetName);
    const apiUpdate = findReleaseAsset(release.assets, config.updateAssetName);
    const apiManifest = findReleaseAsset(release.assets, config.releaseManifestAssetName);
    const compareAsset = (api, declared) => Boolean(api && api.browser_download_url && Number(api.size) === declared.size && String(api.digest || '').toLowerCase() === `sha256:${declared.sha256}` && normalizeTrustedReleaseUrl(api.browser_download_url) && normalizeTrustedReleaseUrl(api.browser_download_url) === normalizeTrustedReleaseUrl(declared.url));
    const setupValid = compareAsset(apiSetup, channel.setup);
    const updateValid = compareAsset(apiUpdate, channel.inAppUpdate);
    const manifestValid = compareAsset(apiManifest, channel.releaseManifest);
    const allValid = setupValid && updateValid && manifestValid;

    latestReleaseData = release;
    latestRepositoryData = repo;
    latestManifestData = rawManifest;
    $('#releaseVersion').textContent = channel.version;
    $('#releaseName').textContent = release.name || release.tag_name;
    $('#releaseDate').textContent = `${textFor('releasePublished')}: ${formatDate(release.published_at)} · ${language === 'uk' ? 'Канал' : 'Channel'}: stable`;
    const notes = String(release.body || '').trim().slice(0, 360);
    $('#releaseNotes').textContent = notes;
    $('#releaseNotes').hidden = !notes;
    $('#releaseStatus').textContent = allValid
      ? (language === 'uk' ? 'Стабільний канал перевірено' : 'Stable update channel verified')
      : (language === 'uk' ? 'Потрібна перевірка релізу' : 'Release verification required');
    $('#releaseSignal').classList.toggle('ready', allValid);
    const setupStatus = $('#setupAssetStatus');
    const updateStatus = $('#updateAssetStatus');
    const manifestStatus = $('#manifestAssetStatus');
    if (setupStatus) {
      setupStatus.textContent = setupValid ? `✓ ${textFor('setupReady')}` : `✕ ${language === 'uk' ? 'Інсталятор відсутній або контрольна сума не збігається' : 'Installer missing or checksum mismatch'}`;
      setupStatus.classList.toggle('available', setupValid); setupStatus.classList.toggle('missing', !setupValid);
    }
    if (updateStatus) {
      updateStatus.textContent = updateValid ? `✓ ${textFor('updateReady')}` : `✕ ${language === 'uk' ? 'Пакет оновлення відсутній або контрольна сума не збігається' : 'Update package missing or checksum mismatch'}`;
      updateStatus.classList.toggle('available', updateValid); updateStatus.classList.toggle('missing', !updateValid);
    }
    if (manifestStatus) {
      manifestStatus.textContent = manifestValid
        ? `✓ ${language === 'uk' ? 'Маніфест релізу та канал синхронізовані' : 'Release manifest and update channel are in sync'}`
        : `✕ ${language === 'uk' ? 'Маніфест релізу не збігається' : 'Release manifest mismatch'}`;
      manifestStatus.classList.toggle('available', manifestValid); manifestStatus.classList.toggle('missing', !manifestValid);
    }
    setDigest('setup', setupValid ? channel.setup : null);
    setDigest('update', updateValid ? channel.inAppUpdate : null);
    const releaseLink = $('#releasePageLink');
    if (releaseLink) { releaseLink.href = channel.releaseUrl; releaseLink.hidden = false; }
    const button = $('#downloadButton');
    if (setupValid && allValid) {
      button.href = channel.setup.url;
      button.target = '_blank';
      button.rel = 'noopener noreferrer';
      button.setAttribute('aria-disabled', 'false');
      button.classList.remove('disabled');
      $('#releaseError').textContent = '';
    } else {
      button.href = '#download'; button.removeAttribute('target'); button.removeAttribute('rel');
      button.setAttribute('aria-disabled', 'true'); button.classList.add('disabled');
      $('#releaseError').textContent = language === 'uk'
        ? 'Завантаження заблоковано: дані стабільного каналу не збігаються з опублікованим GitHub Release.'
        : 'Download blocked: stable-channel metadata does not match the published GitHub Release.';
    }
  }
  async function loadLatestRelease(options = {}) {
    const repo = getConfiguredRepository();
    if (!repo) {
      setReleaseStatus(textFor('noRepo'));
      $('#releaseError').textContent = textFor('noRepo');
      return;
    }
    const cacheKey = `${RELEASE_CACHE_KEY}:${repo.owner}/${repo.repo}`;
    let cached = null;
    try { cached = JSON.parse(safeGet(cacheKey) || 'null'); } catch { cached = null; }
    if (!options.force && cached && cached.savedAt && Date.now() - cached.savedAt < RELEASE_CACHE_MS && cached.release && cached.manifest) {
      try { updateReleaseCard(cached.release, repo, cached.manifest); } catch (error) { $('#releaseError').textContent = String(error?.message || error); }
    }
    try {
      const apiUrl = `https://api.github.com/repos/${encodeURIComponent(repo.owner)}/${encodeURIComponent(repo.repo)}/releases/latest`;
      const manifestUrl = new URL(config.stableManifestUrl || './updates/stable.json', document.baseURI).href;
      const [releaseResponse, manifestResponse] = await Promise.all([
        fetch(apiUrl, { headers: { Accept: 'application/vnd.github+json' }, cache: 'no-store' }),
        fetch(manifestUrl, { headers: { Accept: 'application/json' }, cache: 'no-store' })
      ]);
      if (releaseResponse.status === 404) throw new Error('No published stable GitHub release was found.');
      if (!releaseResponse.ok) throw new Error(`GitHub API returned ${releaseResponse.status}.`);
      if (!manifestResponse.ok) throw new Error(`Stable update manifest returned ${manifestResponse.status}.`);
      const [release, manifest] = await Promise.all([releaseResponse.json(), manifestResponse.json()]);
      updateReleaseCard(release, repo, manifest);
      safeSet(cacheKey, JSON.stringify({ savedAt: Date.now(), release, manifest }));
    } catch (error) {
      if (!cached?.release || !cached?.manifest) {
        setReleaseStatus(textFor('releaseError'));
        $('#releaseError').textContent = String(error?.message || textFor('releaseError'));
        $('#downloadButton').classList.add('disabled');
        $('#downloadButton').setAttribute('aria-disabled', 'true');
      } else {
        $('#releaseError').textContent = language === 'uk'
          ? `Не вдалося оновити перевірку; показано останні збережені дані. ${String(error?.message || '')}`
          : `Could not refresh verification; showing the last cached data. ${String(error?.message || '')}`;
      }
    }
  }

  function initMobileMenu() {
    const button = $('#mobileMenu');
    const nav = $('.main-nav');
    button?.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      button.setAttribute('aria-expanded', String(isOpen));
      button.textContent = isOpen ? '×' : '☰';
    });
    nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      button?.setAttribute('aria-expanded', 'false');
      if (button) button.textContent = '☰';
    }));
  }
  function initLanguagePicker() {
    $('#languageOpen')?.addEventListener('click', openLanguagePicker);
    document.querySelectorAll('.language-option').forEach(button => button.addEventListener('click', () => applyLanguage(button.dataset.language)));
    $('#languageOverlay')?.addEventListener('click', event => { if (event.target.id === 'languageOverlay' && safeGet(LANGUAGE_KEY)) { $('#languageOverlay').hidden = true; document.body.classList.remove('language-open'); } });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && !$('#languageOverlay').hidden && safeGet(LANGUAGE_KEY)) { $('#languageOverlay').hidden = true; document.body.classList.remove('language-open'); } });
  }

  async function init() {
    $('#year').textContent = String(new Date().getFullYear());
    initMobileMenu();
    initLanguagePicker();
    $('#refreshReleaseButton')?.addEventListener('click', () => { void loadLatestRelease({ force: true }); });
    const savedLanguage = safeGet(LANGUAGE_KEY);
    if (savedLanguage === 'uk' || savedLanguage === 'en') {
      applyLanguage(savedLanguage);
    } else {
      // Keep the page visible to visitors and search crawlers; the chooser remains in the header.
      applyLanguage('en', false);
      void getSuggestedLanguage().then(nextLanguage => {
        suggestedLanguage = nextLanguage;
        suggestionReady = true;
        updateLanguageRecommendation();
      });
    }

    await loadLatestRelease();
    // Keep an already-open page in sync when a new release is published.
    window.setInterval(() => { void loadLatestRelease(); }, RELEASE_CACHE_MS);
    window.addEventListener('focus', () => { void loadLatestRelease(); });
  }

  document.addEventListener('DOMContentLoaded', () => { void init(); });
})();
