(() => {
  const app = document.querySelector('#app');
  const panels = [...document.querySelectorAll('[data-view-panel]')];
  const toastEl = document.querySelector('[data-toast]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentView = 'notetaker';
  let liveTimer = null;
  let liveSeconds = 0;
  let processingTimer = null;
  let toastTimer = null;
  let videoTimer = null;
  let selectedSource = 'Display 1 · Meeting and Ops App';
  let visualCount = 4;

  const showToast = (message, icon = '✓') => {
    window.clearTimeout(toastTimer);
    toastEl.querySelector('span').textContent = icon;
    toastEl.querySelector('strong').textContent = message;
    toastEl.classList.add('is-visible');
    toastTimer = window.setTimeout(() => toastEl.classList.remove('is-visible'), 2200);
  };

  const setView = (view, options = {}) => {
    currentView = view;
    app.dataset.view = view;
    panels.forEach(panel => panel.classList.toggle('is-visible', panel.dataset.viewPanel === view));
    const navView = ['output', 'workflows'].includes(view) ? 'workflows' : 'notetaker';
    document.querySelectorAll('[data-nav]').forEach(button => {
      const active = button.dataset.nav === navView;
      button.classList.toggle('is-active', active);
      if (button.closest('nav') || button.classList.contains('mobile-tab')) {
        button.setAttribute('aria-current', active ? 'page' : 'false');
      }
    });
    window.history.replaceState({}, '', `#${view}`);
    if (!options.keepScroll) window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    const heading = panels.find(panel => panel.dataset.viewPanel === view)?.querySelector('h1, h2');
    window.setTimeout(() => heading?.focus?.({ preventScroll: true }), 0);
  };

  document.querySelectorAll('[data-nav]').forEach(button => {
    button.addEventListener('click', event => {
      event.preventDefault();
      const target = button.dataset.nav;
      if (['notetaker', 'workflows'].includes(target)) setView(target);
      else showToast(`${target[0].toUpperCase()}${target.slice(1)} stays unchanged in this concept`, '•');
    });
  });

  document.querySelectorAll('[data-inert]').forEach(button => button.addEventListener('click', () => showToast('This control is here for product context', '•')));
  document.querySelectorAll('[data-start], [data-new-workflow]').forEach(button => button.addEventListener('click', () => setView('permission')));
  document.querySelectorAll('[data-cancel]').forEach(button => button.addEventListener('click', () => setView('notetaker')));
  document.querySelectorAll('[data-new-note]').forEach(button => button.addEventListener('click', () => showToast('Blank note ready', '＋')));

  const permissionInputs = [...document.querySelectorAll('[data-permission]')];
  const nextPermission = document.querySelector('[data-next-permission]');
  const validateCapturePermissions = () => {
    const allowed = permissionInputs.some(input => input.checked) && document.querySelector('[data-permission="screen"]').checked;
    nextPermission.disabled = !allowed;
  };
  permissionInputs.forEach(input => input.addEventListener('change', validateCapturePermissions));
  nextPermission.addEventListener('click', () => setView('source'));
  document.querySelectorAll('[data-back-permission]').forEach(button => button.addEventListener('click', () => setView('permission')));

  document.querySelectorAll('[data-source]').forEach(option => {
    option.addEventListener('click', () => {
      selectedSource = option.dataset.source;
      document.querySelectorAll('[data-source]').forEach(other => {
        const selected = other === option;
        other.classList.toggle('is-selected', selected);
        other.setAttribute('aria-pressed', String(selected));
      });
      document.querySelector('[data-source-label]').textContent = selectedSource;
    });
  });

  document.querySelectorAll('[data-source-filter]').forEach(tab => {
    tab.addEventListener('click', () => {
      const tabs = [...tab.parentElement.querySelectorAll('button')];
      tabs.forEach(item => { item.classList.toggle('is-active', item === tab); item.setAttribute('aria-selected', String(item === tab)); });
      const matching = tab.dataset.sourceFilter === 'window' ? document.querySelector('[data-source="Allo Operations window"]') : document.querySelector('[data-source="Google Meet window"]');
      matching?.click();
    });
  });
  document.querySelector('.source-tabs button:first-child').addEventListener('click', event => {
    document.querySelectorAll('.source-tabs button').forEach(item => { item.classList.toggle('is-active', item === event.currentTarget); item.setAttribute('aria-selected', String(item === event.currentTarget)); });
    document.querySelector('[data-source="Display 1 · Meeting and Ops App"]').click();
  });

  const consent = document.querySelector('[data-consent]');
  const beginButton = document.querySelector('[data-begin]');
  consent.addEventListener('change', () => { beginButton.disabled = !consent.checked; });

  const formatTime = seconds => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
  const liveMomentCopy = [
    ['Release state', '“The release state is correct—keep it.”'],
    ['Offsite checkmark', '“Verify this same state in the offsite view.”'],
    ['Owner assigned', '“Suryansh can take the UI changes.”'],
    ['Launch approval', '“Good to release after those two updates.”']
  ];

  const flashCapture = (title, quote) => {
    const captureToast = document.querySelector('[data-capture-toast]');
    captureToast.querySelector('strong').textContent = title;
    captureToast.querySelector('small').textContent = quote;
    captureToast.classList.remove('is-visible');
    requestAnimationFrame(() => captureToast.classList.add('is-visible'));
    window.setTimeout(() => captureToast.classList.remove('is-visible'), 2600);
  };

  const addAutomaticMoment = index => {
    if (visualCount >= 8 || !liveMomentCopy[index]) return;
    visualCount += 1;
    document.querySelector('[data-visual-count]').textContent = `${visualCount} visual moments`;
    flashCapture('Visual moment captured', liveMomentCopy[index][1]);
  };

  beginButton.addEventListener('click', () => {
    if (!consent.checked) return;
    setView('live');
    liveSeconds = 0;
    visualCount = 4;
    document.querySelector('[data-visual-count]').textContent = '4 visual moments';
    document.querySelector('[data-timer]').textContent = '00:00';
    window.clearInterval(liveTimer);
    liveTimer = window.setInterval(() => {
      liveSeconds += 1;
      document.querySelector('[data-timer]').textContent = formatTime(liveSeconds);
      if ([3, 6, 9, 12].includes(liveSeconds)) addAutomaticMoment([3, 6, 9, 12].indexOf(liveSeconds));
    }, 1000);
  });

  document.querySelectorAll('[data-toggle-source]').forEach(button => {
    button.addEventListener('click', () => {
      button.classList.toggle('is-on');
      const on = button.classList.contains('is-on');
      button.querySelector('strong').textContent = on ? 'On' : 'Off';
      showToast(`${button.dataset.toggleSource === 'audio' ? 'System audio' : button.dataset.toggleSource} ${on ? 'resumed' : 'paused'}`, on ? '✓' : 'Ⅱ');
    });
  });

  const pauseButton = document.querySelector('[data-pause]');
  pauseButton.addEventListener('click', () => {
    const paused = pauseButton.classList.toggle('is-paused');
    pauseButton.textContent = paused ? '▶' : 'Ⅱ';
    document.querySelectorAll('[data-toggle-source]').forEach(button => button.classList.toggle('is-on', !paused));
    document.querySelectorAll('[data-toggle-source] strong').forEach(label => label.textContent = paused ? 'Off' : 'On');
    showToast(paused ? 'All capture paused' : 'Capture resumed', paused ? 'Ⅱ' : '●');
  });

  document.querySelectorAll('[data-capture]').forEach(button => button.addEventListener('click', () => {
    visualCount += 1;
    document.querySelector('[data-visual-count]').textContent = `${visualCount} visual moments`;
    flashCapture('Moment captured manually', 'Screen, cursor position, and transcript linked.');
    showToast('Visual moment added to the meeting', '✦');
  }));

  const momentPositions = {
    policy: ['59%', '71%', 'Patient Profile → Appointments → 20-minute notice'],
    timer: ['64%', '55%', 'Reschedule modal → Shared 20-minute timer'],
    booking: ['48%', '46%', 'Patient Profile → Upcoming appointment'],
    mode: ['72%', '60%', 'Change mode → Free policy state']
  };
  document.querySelectorAll('[data-moment]').forEach(moment => moment.addEventListener('click', () => {
    document.querySelectorAll('[data-moment]').forEach(item => item.classList.toggle('is-current', item === moment));
    const [left, top, label] = momentPositions[moment.dataset.moment];
    const cursor = document.querySelector('.cursor');
    cursor.style.left = left; cursor.style.top = top;
    document.querySelector('.screen-context span:nth-child(2)').innerHTML = `<strong>Flow sees:</strong> ${label}`;
  }));

  document.querySelector('[data-end]').addEventListener('click', () => {
    window.clearInterval(liveTimer);
    setView('processing');
    window.clearTimeout(processingTimer);
    processingTimer = window.setTimeout(() => setView('ended'), reducedMotion ? 250 : 1900);
  });
  document.querySelector('[data-open-note]').addEventListener('click', () => { setView('notetaker'); showToast('Meeting note opened'); });
  document.querySelectorAll('[data-open-workflow]').forEach(button => {
    const open = () => setView('output');
    button.addEventListener('click', open);
    button.addEventListener('keydown', event => { if (['Enter', ' '].includes(event.key)) { event.preventDefault(); open(); } });
  });

  const outputTabs = [...document.querySelectorAll('[data-output-tab]')];
  const selectOutput = name => {
    outputTabs.forEach(tab => {
      const active = tab.dataset.outputTab === name;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('[data-output-panel]').forEach(panel => panel.classList.toggle('is-active', panel.dataset.outputPanel === name));
  };
  outputTabs.forEach(tab => tab.addEventListener('click', () => selectOutput(tab.dataset.outputTab)));
  document.querySelector('[data-open-visual-brief]').addEventListener('click', () => {
    selectOutput('document');
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  });

  document.querySelectorAll('[data-task-check]').forEach(check => check.addEventListener('change', () => showToast(check.checked ? 'Action marked complete' : 'Action reopened')));
  document.querySelector('[data-share]').addEventListener('click', () => showToast('Private share link copied'));

  const videoRange = document.querySelector('[data-video-range]');
  const videoCurrent = document.querySelector('[data-video-current]');
  const videoCaption = document.querySelector('[data-video-caption]');
  const chapterLabel = document.querySelector('[data-chapter-label]');
  const videoPointer = document.querySelector('[data-video-pointer]');
  const playButton = document.querySelector('[data-video-play]');
  const videoChapters = [
    { start: 4, label: '01 · BOOKING FLOW', caption: 'Open Patient Profile, then select Appointments.', pointer: ['42%', '48%'], doc: '#doc-summary' },
    { start: 18, label: '02 · 20-MINUTE RULE', caption: 'Keep one backend-owned 20-minute timer.', pointer: ['67%', '56%'], doc: '#doc-timer' },
    { start: 32, label: '03 · PERSISTENT NOTICE', caption: 'Make the persistent notice unmistakable.', pointer: ['61%', '66%'], doc: '#doc-persistent' },
    { start: 47, label: '04 · OWNERS & NEXT STEPS', caption: 'Suryansh owns UI; Aditi verifies both views.', pointer: ['73%', '43%'], doc: '#doc-actions' }
  ];
  const setVideoTime = rawValue => {
    const value = Math.max(0, Math.min(55, Number(rawValue)));
    videoRange.value = String(value);
    videoCurrent.textContent = formatTime(value);
    const chapter = [...videoChapters].reverse().find(item => value >= item.start) || videoChapters[0];
    videoCaption.textContent = chapter.caption;
    chapterLabel.textContent = chapter.label;
    videoPointer.style.left = chapter.pointer[0]; videoPointer.style.top = chapter.pointer[1];
    document.querySelectorAll('[data-chapter]').forEach(button => button.classList.toggle('is-active', Number(button.dataset.chapter) === chapter.start));
  };
  videoRange.addEventListener('input', () => setVideoTime(videoRange.value));
  document.querySelectorAll('[data-chapter]').forEach(button => button.addEventListener('click', () => setVideoTime(button.dataset.chapter)));
  playButton.addEventListener('click', () => {
    if (videoTimer) {
      window.clearInterval(videoTimer); videoTimer = null; playButton.textContent = '▶'; playButton.setAttribute('aria-label', 'Play video'); return;
    }
    if (Number(videoRange.value) >= 55) setVideoTime(0);
    playButton.textContent = 'Ⅱ'; playButton.setAttribute('aria-label', 'Pause video');
    videoTimer = window.setInterval(() => {
      const next = Number(videoRange.value) + 1;
      setVideoTime(next);
      if (next >= 55) { window.clearInterval(videoTimer); videoTimer = null; playButton.textContent = '▶'; }
    }, 650);
  });
  document.querySelector('[data-mute]').addEventListener('click', event => { event.currentTarget.classList.toggle('is-muted'); event.currentTarget.textContent = event.currentTarget.classList.contains('is-muted') ? '×' : '⌕'; showToast(event.currentTarget.classList.contains('is-muted') ? 'Recap muted' : 'Recap audio on'); });
  document.querySelector('[data-fullscreen]').addEventListener('click', async () => {
    const stage = document.querySelector('[data-video-stage]');
    if (stage.requestFullscreen) await stage.requestFullscreen(); else showToast('Fullscreen preview is not available here', '•');
  });
  document.querySelectorAll('[data-jump-video]').forEach(button => button.addEventListener('click', () => { selectOutput('video'); setVideoTime(button.dataset.jumpVideo); window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' }); }));

  const promptText = document.querySelector('.agent-prompt code').textContent.trim();
  const copyPrompt = async () => {
    try { await navigator.clipboard.writeText(promptText); showToast('Agent prompt copied'); }
    catch { showToast('Prompt selected—press ⌘C to copy', '•'); }
  };
  document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', copyPrompt));
  document.querySelector('[data-open-codex]').addEventListener('click', async () => {
    if (window.openai?.sendFollowUpMessage) {
      await window.openai.sendFollowUpMessage({ prompt: promptText, title: 'Implement Booking Flow updates' });
    } else {
      await copyPrompt();
      showToast('Codex prompt prepared and copied', '⌘');
    }
  });
  document.querySelector('[data-download]').addEventListener('click', () => {
    const blob = new Blob([promptText], { type: 'text/markdown' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob); link.download = 'booking-flow-execution-package.md'; link.click();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    showToast('Execution package downloaded');
  });
  document.querySelectorAll('[data-agent-section]').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('[data-agent-section]').forEach(item => item.classList.toggle('is-active', item === button));
    showToast(`${button.textContent.trim().replace(/\d+/g, '').trim()} context highlighted`, '⌘');
  }));

  const drawer = document.querySelector('[data-drawer]');
  const openDrawer = () => { drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false'); drawer.querySelector('aside button')?.focus(); };
  const closeDrawer = () => { drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true'); };
  document.querySelectorAll('[data-automation]').forEach(button => button.addEventListener('click', openDrawer));
  document.querySelectorAll('[data-close-drawer]').forEach(button => button.addEventListener('click', closeDrawer));
  document.querySelector('[data-save-automation]').addEventListener('click', () => { closeDrawer(); showToast('Automation saved as a draft', '✦'); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer(); });

  const searchInput = document.querySelector('.search-box input');
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLowerCase();
    const cards = [...document.querySelectorAll('.workflow-card, .workflow-small')];
    cards.forEach(card => card.hidden = Boolean(query) && !card.textContent.toLowerCase().includes(query));
    if (query && cards.every(card => card.hidden)) showToast('No workflows match that search', '⌕');
  });

  setVideoTime(32);
  const initialHash = window.location.hash.slice(1);
  if (['notetaker', 'workflows', 'output'].includes(initialHash)) setView(initialHash, { keepScroll: true });
  else setView('notetaker', { keepScroll: true });
})();
