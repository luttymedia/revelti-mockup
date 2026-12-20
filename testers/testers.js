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
      how: "For each task choose <b>OK</b>, <b>KO</b> (something is wrong) or <b>Couldn't try</b>, add a note if you like, and press <b>Send</b> at the end. Unfinished is fine.",
      roles: 'Roles', language: 'Language', sets: 'Task sets', name: 'Your name', chooseSet: 'Choose a set',
      general: 'Anything else?', send: 'Send my feedback', before: 'Before you start', task: 'Task',
      skip: "Couldn't try", notes: 'Notes', notesHint: 'Notes (optional)',
      needName: 'Please add your name at the top first.',
      preview: (done, total) => `Preview only: nothing was sent yet. ${done} of ${total} tasks answered.`,
      nothing: 'Answer at least one task, or write a comment, before sending.',
      sending: 'Sending…',
      sent: 'Sent. Thank you! If you add or change something, you can send again.',
      failed: 'It could not be sent. Your answers are saved here: check your connection and try again.',
    },
    es: {
      heading: `Pruebas: ${roleName}`,
      welcomeTitle: '¡Te damos la bienvenida y las gracias!',
      site: 'Vas a hacer pruebas en <a href="https://app.revelti.com" target="_blank" rel="noopener">app.revelti.com</a>. Es un sitio de pruebas: nada es real y no se mueve dinero.',
      signUp: `Regístrate como <b>${roleName}</b>. Algunas de las otras "personas" que te encuentres son nuestras cuentas de prueba automáticas.`,
      how: 'En cada tarea elige <b>OK</b>, <b>KO</b> (algo falla) o <b>No pude probar</b>, añade una nota si quieres y pulsa <b>Enviar</b> al final. No pasa nada si no terminas.',
      roles: 'Perfiles', language: 'Idioma', sets: 'Bloques de tareas', name: 'Tu nombre', chooseSet: 'Elige un bloque',
      general: '¿Algo más?', send: 'Enviar mis comentarios', before: 'Antes de empezar', task: 'Tarea',
      skip: 'No pude probar', notes: 'Notas', notesHint: 'Notas (opcional)',
      needName: 'Primero escribe tu nombre arriba.',
      preview: (done, total) => `Solo es una vista previa: todavía no se ha enviado nada. Tareas respondidas: ${done} de ${total}.`,
      nothing: 'Responde al menos a una tarea, o escribe un comentario, antes de enviar.',
      sending: 'Enviando…',
      sent: 'Enviado. ¡Gracias! Si añades o cambias algo, puedes volver a enviarlo.',
      failed: 'No se ha podido enviar. Tus respuestas siguen guardadas aquí: revisa la conexión e inténtalo de nuevo.',
    },
  }[lang];
  document.documentElement.lang = lang;
  document.title = lang === 'es' ? `Revelti: Testing ${roleName}` : `Revelti: ${UI.heading}`;

  const roleLinks = Object.keys(ROLES)
    .map((name) => `<a href="/testers/${name}/"${name === role ? ' aria-current="page"' : ''}>${ROLES[name]}</a>`)
    .join('');
  const languages = ['en', 'es']
    .map((code) => `<button type="button" data-lang="${code}" aria-pressed="${code === lang}">${code.toUpperCase()}</button>`)
    .join('');
  // The role's own welcome lines go in the middle of the shared ones.
  const welcome = [UI.site, UI.signUp, ...ROLE_WELCOME.map(t), UI.how].map((line) => `<li>${line}</li>`).join('');
  document.body.insertAdjacentHTML('afterbegin', `
    <header>
      <div class="top">
        <img src="/images/reveltiLogo.png" alt="Revelti">
        <div class="languages" role="group" aria-label="${UI.language}">${languages}</div>
      </div>
      <h1>${UI.heading}</h1>
      <nav aria-label="${UI.roles}">${roleLinks}</nav>
    </header>
    <main>
      <section class="card"><h2>${UI.welcomeTitle}</h2><ul>${welcome}</ul></section>
      <label class="field" for="name">${UI.name}</label>
      <input type="text" id="name" autocomplete="name">
      <div id="picker"${SETS.length > 1 ? '' : ' hidden'}>
        <p class="field">${UI.chooseSet}</p>
        <nav id="sets" aria-label="${UI.sets}"></nav>
      </div>
      <form id="report">
        <div id="tasks"></div>
        <label class="field" for="general">${UI.general}</label>
        <textarea id="general" name="general"></textarea>
        <button type="submit">${UI.send}</button>
        <p id="result" role="status"></p>
      </form>
    </main>`);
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

  SETS.forEach((item, i) => {
    const link = el('a', { href: `?set=${i + 1}`, textContent: `${i + 1}. ${t(item.name)}` });
    if (i + 1 === number) link.setAttribute('aria-current', 'page');
    document.getElementById('sets').append(link);
  });

  let step = 0;
  for (const task of set.tasks) {
    // Answers are kept per set, so the shared first step can be answered in each.
    const id = `${number}-${task.id}`;
    const card = el('section', { className: task.first ? 'card first' : 'card' });
    card.append(el('h2', { textContent: task.first ? UI.before : `${UI.task} ${++step}` }), el('p', { textContent: t(task.text) }));
    if (task.steps) card.append(el('ol', {}, ...task.steps.map((item) => el('li', { textContent: t(item) }))));
    if (task.expect) card.append(el('p', { className: 'expect', textContent: t(task.expect) }));
    const choices = el('div', { className: 'choices' });
    for (const [value, label] of [['ok', 'OK'], ['ko', 'KO'], ['skip', UI.skip]]) {
      const radio = el('input', { type: 'radio', name: id, value, checked: saved[id] === value });
      choices.append(el('label', {}, radio, el('span', { textContent: label })));
    }
    const note = el('textarea', { name: `${id}-note`, placeholder: UI.notesHint, value: saved[`${id}-note`] || '' });
    note.setAttribute('aria-label', UI.notes);
    card.append(choices, note);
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
  });
  form.addEventListener('input', () => {
    for (const [field, value] of new FormData(form)) saved[field] = value;
    localStorage.setItem(key, JSON.stringify(saved));
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const result = document.getElementById('result');
    const say = (text) => { result.textContent = text; };
    // Every task goes, so that something cleared since the last send is cleared in the sheet too.
    // Task texts go in English.
    const answers = set.tasks
      .map((task) => ({
        id: task.id,
        task: task.steps ? `${task.text.en} ${task.steps.map((item, i) => `${i + 1}) ${item.en}`).join(' ')}` : task.text.en,
        result: saved[`${number}-${task.id}`] || '',
        notes: (saved[`${number}-${task.id}-note`] || '').trim(),
      }));
    const answered = answers.filter((answer) => answer.result || answer.notes).length;
    const comment = (saved.general || '').trim();
    if (!name.value.trim()) return say(UI.needName);
    if (!answered && !comment) return say(UI.nothing);
    if (!FEEDBACK_URL) return say(UI.preview(answered, set.tasks.length));

    const button = form.querySelector('button');
    button.disabled = true;
    say(UI.sending);
    try {
      // Sent as plain text: Google's script does not accept the extra check browsers make for JSON.
      const response = await fetch(FEEDBACK_URL, {
        method: 'POST',
        body: JSON.stringify({
          tester, name: name.value.trim(), role, set: `${number}. ${set.name.en}`, language: lang, answers, general: comment,
        }),
      });
      if (!(await response.json()).ok) throw new Error('refused');
      say(UI.sent);
    } catch (error) {
      console.error(error);
      say(UI.failed);
    } finally {
      button.disabled = false;
    }
  });
})();
