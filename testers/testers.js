// Builds every tester page from the role's tasks.js (ROLE_WELCOME and SETS), in English or Spanish,
// shows the set named in the link (?set=2), keeps the tester's answers in this browser and sends them
// to a Google Sheet (see FEEDBACK_URL).
(() => {
  // The web app address of the Google Sheet's script (its source: revelti-bots/docs/tester-feedback.gs).
  // While empty, Send only previews.
  const FEEDBACK_URL = 'https://script.google.com/macros/s/AKfycbwiBnL2E2Sb8MHzS9_HRikVR5kmsApV_t3HGe6EajzSxulrXoG_bFQkf_sabUHQd0jD_g/exec';
  const role = document.body.dataset.role;
  // Same choice and same rule as the landing page (js/i18n.js): what was chosen before, else the
  // browser's language.
  const chosen = localStorage.getItem('revelti_lang');
  const spanishBrowser = (navigator.languages || [navigator.language]).some((code) => /^(es|ca|eu|gl)/i.test(code || ''));
  const lang = ['en', 'es'].includes(chosen) ? chosen : spanishBrowser ? 'es' : 'en';
  const t = (text) => text[lang];

  const ROLES = {
    en: { attendee: 'Attendee', organizer: 'Organizer', creative: 'Creative', promoter: 'Promoter' },
    es: { attendee: 'Asistente', organizer: 'Organizador', creative: 'Creativo', promoter: 'Promotor' },
  }[lang];
  const roleName = ROLES[role].toLowerCase();
  // The words shared by every page.
  const UI = {
    en: {
      heading: `${ROLES[role]} testing`,
      welcomeTitle: 'Welcome, and thank you!',
      site: 'You are testing at <a href="https://app.revelti.com" target="_blank" rel="noopener">app.revelti.com</a>. It is a test site: nothing is real and no money moves.',
      signUp: `Sign up as ${/^[aeiou]/.test(role) ? 'an' : 'a'} <b>${roleName}</b>. Some of the other "people" you meet are our automated test accounts.`,
      how: "For each task choose <b>OK</b>, <b>KO</b> (something is wrong) or <b>Couldn't try</b>, add a note if you like, and press <b>Send</b> at the end. Every task needs one of the three buttons selected (notes are optional).",
      rewardNotice: "<b>A thank-you reward awaits:</b> Thank you so much for taking the time to help test Revelti. At the end of the form, once you send your feedback, you'll be able to claim your reward.",
      roles: 'Roles', language: 'Language', sets: 'Task sets', name: 'Your name', chooseSet: 'Choose a set',
      general: 'Anything else?', send: 'Send my feedback', sendClaim: 'Send my feedback & claim my reward', before: 'Before you start', task: 'Task',
      skip: "Couldn't try", notes: 'Notes', notesHint: 'Notes (optional)',
      needName: 'Please add your name at the top first.',
      needAllTasks: (n) => (n === 1 ? "Please choose OK, KO, or Couldn't try for the remaining task before sending." : `Please choose OK, KO, or Couldn't try for every task before sending (${n} remaining).`),
      cardMissing: "Please select OK, KO, or Couldn't try.",
      preview: (done, total) => `Preview only: nothing was sent yet. ${done} of ${total} tasks answered.`,
      sending: 'Sending…',
      sent: 'Sent. Thank you! If you add or change something, you can send again.',
      failed: 'It could not be sent. Your answers are saved here: check your connection and try again.',
      modalTitle: 'Claim your thank-you reward',
      modalClose: 'Close',
      organizerIntro: "Thank you for testing Revelti as an organizer! Choose the reward you'd like to claim when we launch:",
      organizerOpt1Title: 'Free event marketing consultation with Morenow',
      organizerOpt1Desc: 'A free consultation for your events with professional marketing agency <a href="https://morenow.es/" target="_blank" rel="noopener">Morenow</a> (paid for by Revelti), covering areas like Meta ads, social media posts, and online presence.',
      organizerOpt2Title: '10 GB of free storage for your first year',
      organizerOpt2Desc: 'Enjoy 10 GB of free media storage on Revelti for your events during your first year.',
      creativeTitle: '10 GB of free storage',
      creativeDesc: "Thank you for testing Revelti as a creative! You'll get <b>10 GB of free storage</b> to use for your events once the platform launches.",
      generalRewardIntro: "Thank you for testing Revelti! Leave your email below and we'll be in touch as soon as the platform officially launches so you can claim your reward.",
      emailLabel: 'Your email',
      emailPlaceholder: 'you@example.com',
      emailHint: "We'll notify you once Revelti launches so your reward is ready to claim on the platform.",
      encourage: "<b>Want to help even more?</b> Testing the other task sets in your profile, or even trying out the other profiles' task sets, would be greatly appreciated!",
      modalCancel: 'Cancel',
      modalConfirm: 'Confirm & send feedback',
      needReward: 'Please choose one of the two rewards.',
      needEmail: 'Please enter a valid email address.',
    },
    es: {
      heading: `Pruebas: ${roleName}`,
      welcomeTitle: '¡Te damos la bienvenida y las gracias!',
      site: 'Vas a hacer pruebas en <a href="https://app.revelti.com" target="_blank" rel="noopener">app.revelti.com</a>. Es un sitio de pruebas: nada es real y no se mueve dinero.',
      signUp: `Regístrate como <b>${roleName}</b>. Algunas de las otras "personas" que te encuentres son nuestras cuentas de prueba automáticas.`,
      how: 'En cada tarea elige <b>OK</b>, <b>KO</b> (algo falla) o <b>No pude probar</b>, añade una nota si quieres y pulsa <b>Enviar</b> al final. Cada tarea necesita uno de los tres botones seleccionado (las notas son opcionales).',
      rewardNotice: '<b>Tienes una recompensa esperándote:</b> Muchas gracias por dedicar tu tiempo a ayudarnos a probar Revelti. Al final del formulario, cuando envíes tus comentarios, podrás reclamar tu recompensa.',
      roles: 'Perfiles', language: 'Idioma', sets: 'Bloques de tareas', name: 'Tu nombre', chooseSet: 'Elige un bloque',
      general: '¿Algo más?', send: 'Enviar mis comentarios', sendClaim: 'Enviar mis comentarios y reclamar mi recompensa', before: 'Antes de empezar', task: 'Tarea',
      skip: 'No pude probar', notes: 'Notas', notesHint: 'Notas (opcional)',
      needName: 'Primero escribe tu nombre arriba.',
      needAllTasks: (n) => (n === 1 ? 'Elige OK, KO o No pude probar en la tarea que falta antes de enviar.' : `Elige OK, KO o No pude probar en todas las tareas antes de enviar (faltan ${n}).`),
      cardMissing: 'Elige OK, KO o No pude probar.',
      preview: (done, total) => `Solo es una vista previa: todavía no se ha enviado nada. Tareas respondidas: ${done} de ${total}.`,
      sending: 'Enviando…',
      sent: 'Enviado. ¡Gracias! Si añades o cambias algo, puedes volver a enviarlo.',
      failed: 'No se ha podido enviar. Tus respuestas siguen guardadas aquí: revisa la conexión e inténtalo de nuevo.',
      modalTitle: 'Reclama tu recompensa',
      modalClose: 'Cerrar',
      organizerIntro: '¡Gracias por probar Revelti como organizador! Elige la recompensa que prefieres reclamar cuando lancemos la plataforma:',
      organizerOpt1Title: 'Consultoría gratuita de marketing para tus eventos con Morenow',
      organizerOpt1Desc: 'Una consultoría gratuita para tus eventos con la agencia profesional de marketing <a href="https://morenow.es/" target="_blank" rel="noopener">Morenow</a> (cubierta por Revelti), enfocada en mejorar tus anuncios en Meta, tus publicaciones y tu presencia en redes sociales.',
      organizerOpt2Title: '10 GB de almacenamiento gratuito el primer año',
      organizerOpt2Desc: 'Disfruta de 10 GB de almacenamiento gratuito en Revelti para tus eventos durante tu primer año.',
      creativeTitle: '10 GB de almacenamiento gratuito',
      creativeDesc: '¡Gracias por probar Revelti como creativo! Recibirás <b>10 GB de almacenamiento gratuito</b> para tus eventos cuando lancemos la plataforma.',
      generalRewardIntro: '¡Gracias por probar Revelti! Déjanos tu email abajo y nos pondremos en contacto contigo en cuanto lancemos la plataforma oficialmente para que puedas reclamar tu recompensa.',
      emailLabel: 'Tu email',
      emailPlaceholder: 'tu@email.com',
      emailHint: 'Te avisaremos en cuanto lancemos Revelti para que tu recompensa esté lista para reclamar en la plataforma.',
      encourage: '<b>¿Quieres ayudar un poco más?</b> Te agradeceríamos muchísimo si también pruebas los otros bloques de tareas de tu perfil o incluso los de otros perfiles.',
      modalCancel: 'Cancelar',
      modalConfirm: 'Confirmar y enviar comentarios',
      needReward: 'Elige una de las dos recompensas.',
      needEmail: 'Introduce una dirección de email válida.',
    },
  }[lang];
  document.documentElement.lang = lang;
  document.title = lang === 'es' ? `Revelti: Testing ${roleName}` : `Revelti: ${UI.heading}`;

  // Decorative line icons; the words next to them carry the meaning.
  const icon = (paths) => `<svg viewBox="0 0 24 24" aria-hidden="true">${paths}</svg>`;
  const ICONS = {
    attendee: icon('<path d="M3 7h18v3.5a1.5 1.5 0 0 0 0 3V17H3v-3.5a1.5 1.5 0 0 0 0-3z"/><path d="M14.5 7v2m0 2v2m0 2v2"/>'),
    organizer: icon('<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4m8-4v4m-7 8 2 2 4-4"/>'),
    creative: icon('<path d="M4 7.5h3.5L9 5h6l1.5 2.5H20A1.5 1.5 0 0 1 21.5 9v9a1.5 1.5 0 0 1-1.5 1.5H4A1.5 1.5 0 0 1 2.5 18V9A1.5 1.5 0 0 1 4 7.5z"/><circle cx="12" cy="13" r="3.5"/>'),
    promoter: icon('<path d="M4 10v4h3l10 5V5L7 10z"/><path d="M7.5 14.5 9 20h2.5l-1.3-4.2M20 10v4"/>'),
    ok: icon('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
    ko: icon('<path d="m6.5 6.5 11 11m0-11-11 11"/>'),
    skip: icon('<path d="M6 12h12"/>'),
    gift: icon('<rect x="3.5" y="8" width="17" height="4" rx="1"/><path d="M12 8v12.5M5.5 12v7a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5v-7"/><path d="M12 8H8.5a2.25 2.25 0 1 1 0-4.5C11 3.5 12 8 12 8zm0 0h3.5a2.25 2.25 0 1 0 0-4.5C13 3.5 12 8 12 8z"/>'),
  };
  const getSavedEmail = () => (localStorage.getItem('revelti_testing_email') || '').trim();
  const getSavedReward = () => (localStorage.getItem('revelti_testing_reward') || '').trim();
  const manySets = SETS.length > 1;
  // Each link carries its own role, which gives it that role's colours (testers.css).
  const roleLinks = Object.keys(ROLES)
    .map((name) => `<a href="/testers/${name}/" data-role="${name}"${name === role ? ' aria-current="page"' : ''}>${ICONS[name]}<span>${ROLES[name]}</span></a>`)
    .join('');
  // The set picker comes before the tasks and again after them, so finishing one set leads to the next.
  const picker = (attributes) => `
      <section class="picker" ${attributes}${manySets ? '' : ' hidden'}>
        <h2>${UI.chooseSet}</h2>
        <nav class="sets" aria-label="${UI.sets}"></nav>
      </section>`;
  const languages = ['en', 'es']
    .map((code) => `<button type="button" data-lang="${code}" aria-pressed="${code === lang}">${code.toUpperCase()}</button>`)
    .join('');
  // Profile-specific reward block shown inside the modal on first submission.
  const rewardSection = role === 'organizer' ? `
      <p class="modal-intro">${UI.organizerIntro}</p>
      <div class="reward-options" role="radiogroup" aria-label="${UI.modalTitle}">
        <label class="reward-option">
          <input type="radio" name="reward-choice" value="Free event marketing consultation with Morenow (paid by Revelti)">
          <div>
            <strong>${UI.organizerOpt1Title}</strong>
            <span>${UI.organizerOpt1Desc}</span>
          </div>
        </label>
        <label class="reward-option">
          <input type="radio" name="reward-choice" value="10 GB free storage for 1st year">
          <div>
            <strong>${UI.organizerOpt2Title}</strong>
            <span>${UI.organizerOpt2Desc}</span>
          </div>
        </label>
      </div>` : role === 'creative' ? `
      <div class="reward-highlight">
        <strong>${UI.creativeTitle}</strong>
        <p>${UI.creativeDesc}</p>
      </div>` : `
      <p class="modal-intro">${UI.generalRewardIntro}</p>`;
  // The role's own welcome lines go in the middle of the shared ones.
  const welcome = [UI.site, UI.signUp, ...ROLE_WELCOME.map(t), UI.how].map((line) => `<li>${line}</li>`).join('');
  document.body.insertAdjacentHTML('afterbegin', `
    <header>
      <div class="top">
        <img src="/images/reveltiLogo.png" alt="Revelti">
        <div class="languages" role="group" aria-label="${UI.language}">${languages}</div>
      </div>
      <nav class="roles" aria-label="${UI.roles}">${roleLinks}</nav>
    </header>
    <main>
      <section class="profile">
        <h1>${UI.heading}</h1>
        <div class="welcome">
          <h2>${UI.welcomeTitle}</h2>
          <ul>${welcome}</ul>
          <div class="reward-notice">${ICONS.gift}<p>${UI.rewardNotice}</p></div>
        </div>
      </section>
      <div class="name">
        <label class="field" for="name">${UI.name}</label>
        <input type="text" id="name" autocomplete="name">
      </div>
      ${picker('id="picker"')}
      <form id="report" novalidate>
        <div id="tasks"></div>
        <div class="finish">
          <label class="field" for="general">${UI.general}</label>
          <textarea id="general" name="general"></textarea>
          <button type="submit" id="send-btn">${getSavedEmail() ? UI.send : UI.sendClaim}</button>
          <p id="result" role="status"></p>
        </div>
      </form>
      <div class="more">
        ${picker('')}
        <nav class="roles" aria-label="${UI.roles}">${roleLinks}</nav>
      </div>
    </main>
    <dialog id="reward-modal" class="reward-modal" aria-labelledby="reward-modal-title">
      <div class="modal-header">
        <h2 id="reward-modal-title" class="modal-title">${ICONS.gift}<span>${UI.modalTitle}</span></h2>
        <button type="button" class="modal-close" aria-label="${UI.modalClose}">&times;</button>
      </div>
      <form id="reward-form" class="modal-body" novalidate>
        ${rewardSection}
        <div class="modal-field">
          <label for="reward-email">${UI.emailLabel}</label>
          <input type="email" id="reward-email" autocomplete="email" placeholder="${UI.emailPlaceholder}" required>
          <p class="modal-hint">${UI.emailHint}</p>
        </div>
        <div class="reward-encourage">${UI.encourage}</div>
        <p id="modal-error" class="modal-error" role="alert"></p>
        <div class="modal-actions">
          <button type="button" class="modal-cancel">${UI.modalCancel}</button>
          <button type="submit" class="modal-submit">${UI.modalConfirm}</button>
        </div>
      </form>
    </dialog>`);
  // Answers are saved as they are typed, so reloading in the other language keeps them.
  for (const button of document.querySelectorAll('[data-lang]')) {
    button.addEventListener('click', () => {
      localStorage.setItem('revelti_lang', button.dataset.lang);
      location.reload();
    });
  }

  const key = `revelti_testing_${role}`;
  const saved = JSON.parse(localStorage.getItem(key) || '{}');
  const asked = Number(new URLSearchParams(location.search).get('set'));
  const number = SETS[asked - 1] ? asked : 1;
  const set = SETS[number - 1];
  const el = (tag, props = {}, ...children) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
  };

  // Tasks answered in each set, shown on the pickers. A task counts once one of the three buttons is chosen.
  const progress = [];
  const showProgress = () => progress.forEach(({ link, count, bar, tasks, prefix }) => {
    const done = tasks.filter((task) => Boolean(saved[`${prefix}-${task.id}`])).length;
    count.textContent = `${done}/${tasks.length}`;
    bar.style.width = `${(done / tasks.length) * 100}%`;
    link.classList.toggle('done', done === tasks.length);
  });
  for (const nav of document.querySelectorAll('.sets')) {
    SETS.forEach((item, i) => {
      const count = el('span', { className: 'count' });
      const bar = el('span');
      // #picker: open the other set at its tasks, not at the welcome text again.
      const link = el('a', { href: `?set=${i + 1}#picker` },
        el('span', { className: 'number', textContent: `${i + 1}.` }), ' ',
        el('span', { className: 'set-name', textContent: t(item.name) }), ' ',
        count, el('span', { className: 'bar' }, bar));
      if (i + 1 === number) link.setAttribute('aria-current', 'page');
      nav.append(link);
      progress.push({ link, count, bar, tasks: item.tasks, prefix: i + 1 });
    });
  }
  showProgress();
  if (manySets) {
    document.getElementById('tasks').append(el('h2', { className: 'set-title' },
      el('span', { className: 'number', textContent: `${number}.` }), ` ${t(set.name)}`));
  }

  let step = 0;
  const taskCards = new Map();
  for (const task of set.tasks) {
    // Answers are kept per set, so the shared first step can be answered in each.
    const id = `${number}-${task.id}`;
    const card = el('section', { className: task.first ? 'card first' : 'card' });
    card.append(el(manySets ? 'h3' : 'h2', { textContent: task.first ? UI.before : `${UI.task} ${++step}` }), el('p', { innerHTML: t(task.text) }));
    if (task.steps) card.append(el('ol', {}, ...task.steps.map((item) => el('li', { innerHTML: t(item) }))));
    if (task.expect) card.append(el('p', { className: 'expect', textContent: t(task.expect) }));
    const choices = el('div', { className: 'choices' });
    for (const [value, label] of [['ok', 'OK'], ['ko', 'KO'], ['skip', UI.skip]]) {
      const radio = el('input', { type: 'radio', name: id, value, checked: saved[id] === value });
      choices.append(el('label', {}, radio, el('span', { innerHTML: `${ICONS[value]}${label}` })));
    }
    const note = el('textarea', { name: `${id}-note`, placeholder: UI.notesHint, value: saved[`${id}-note`] || '' });
    note.setAttribute('aria-label', UI.notes);
    card.append(choices, note);
    taskCards.set(id, card);
    document.getElementById('tasks').append(card);
  }

  // Tells this browser's answers apart, so that sending again updates its own rows in the sheet.
  let tester = localStorage.getItem('revelti_testing_id');
  if (!tester) {
    tester = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    localStorage.setItem('revelti_testing_id', tester);
  }

  const name = document.getElementById('name');
  const general = document.getElementById('general');
  const form = document.getElementById('report');
  const sendBtn = document.getElementById('send-btn');
  const result = document.getElementById('result');
  const modal = document.getElementById('reward-modal');
  const modalForm = document.getElementById('reward-form');
  const modalEmail = document.getElementById('reward-email');
  const modalError = document.getElementById('modal-error');
  const say = (text) => { result.textContent = text; };

  const setCardMissing = (card, isMissing) => {
    card.classList.toggle('missing', isMissing);
    const existing = card.querySelector('.card-error');
    if (isMissing && !existing) {
      card.append(el('p', { className: 'card-error', textContent: UI.cardMissing }));
    } else if (!isMissing && existing) {
      existing.remove();
    }
  };

  name.value = localStorage.getItem('revelti_testing_name') || '';
  general.value = saved.general || '';
  name.addEventListener('input', () => localStorage.setItem('revelti_testing_name', name.value));
  // Clicking the chosen answer again clears it. (At this point a new choice is not saved yet, so
  // only a second click matches.)
  form.addEventListener('click', (event) => {
    const radio = event.target;
    if (radio.type !== 'radio' || saved[radio.name] !== radio.value) return;
    radio.checked = false;
    delete saved[radio.name];
    localStorage.setItem(key, JSON.stringify(saved));
    showProgress();
  });
  form.addEventListener('input', (event) => {
    for (const [field, value] of new FormData(form)) saved[field] = value;
    localStorage.setItem(key, JSON.stringify(saved));
    if (event.target.type === 'radio' && taskCards.has(event.target.name)) {
      setCardMissing(taskCards.get(event.target.name), false);
      if (!form.querySelector('.card.missing')) say('');
    }
    showProgress();
  });

  const submitFeedback = async () => {
    // Every task goes, so that something cleared since the last send is cleared in the sheet too.
    // Task texts go in English.
    const answers = set.tasks
      .map((task) => ({
        id: task.id,
        task: task.steps ? `${task.text.en} ${task.steps.map((item, i) => `${i + 1}) ${item.en}`).join(' ')}` : task.text.en,
        result: saved[`${number}-${task.id}`] || '',
        notes: (saved[`${number}-${task.id}-note`] || '').trim(),
      }));
    const answered = answers.filter((answer) => answer.result).length;
    const comment = (saved.general || '').trim();
    if (!FEEDBACK_URL) return say(UI.preview(answered, set.tasks.length));

    sendBtn.disabled = true;
    say(UI.sending);
    try {
      // Sent as plain text: Google's script does not accept the extra check browsers make for JSON.
      const response = await fetch(FEEDBACK_URL, {
        method: 'POST',
        body: JSON.stringify({
          tester,
          name: name.value.trim(),
          email: getSavedEmail(),
          reward: getSavedReward(),
          role,
          set: `${number}. ${set.name.en}`,
          language: lang,
          answers,
          general: comment,
        }),
      });
      if (!(await response.json()).ok) throw new Error('refused');
      say(UI.sent);
    } catch (error) {
      console.error(error);
      say(UI.failed);
    } finally {
      sendBtn.disabled = false;
    }
  };

  modal.querySelector('.modal-close').addEventListener('click', () => modal.close());
  modal.querySelector('.modal-cancel').addEventListener('click', () => modal.close());
  modal.addEventListener('click', (event) => {
    if (event.target === modal) modal.close();
  });

  modalForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    modalError.textContent = '';

    let rewardValue = '';
    if (role === 'organizer') {
      const picked = modalForm.querySelector('input[name="reward-choice"]:checked');
      if (!picked) {
        modalError.textContent = UI.needReward;
        return;
      }
      rewardValue = picked.value;
    } else if (role === 'creative') {
      rewardValue = '10 GB free storage for events';
    } else {
      rewardValue = 'Launch reward';
    }

    const emailValue = modalEmail.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      modalError.textContent = UI.needEmail;
      modalEmail.focus();
      return;
    }

    localStorage.setItem('revelti_testing_email', emailValue);
    localStorage.setItem('revelti_testing_reward', rewardValue);
    sendBtn.textContent = UI.send;
    modal.close();
    await submitFeedback();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!name.value.trim()) {
      say(UI.needName);
      name.focus();
      return;
    }

    const missingCards = [];
    for (const task of set.tasks) {
      const id = `${number}-${task.id}`;
      const card = taskCards.get(id);
      const isMissing = !saved[id];
      setCardMissing(card, isMissing);
      if (isMissing) missingCards.push(card);
    }
    if (missingCards.length > 0) {
      say(UI.needAllTasks(missingCards.length));
      missingCards[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    say('');

    // Only ask for email/reward once across all profiles and submissions.
    if (!getSavedEmail()) {
      modalError.textContent = '';
      modal.showModal();
      return;
    }

    await submitFeedback();
  });
})();
