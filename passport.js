/* Serenity Passport: self-reported learning milestones, stored on this device only. */
(() => {
  'use strict';

  const key = 'serenity-passport-v1';
  const stages = [
    {
      id: 'language',
      title: 'German language',
      desc: 'Build the language foundation for nursing in Germany.',
      href: '#/anerkennung/language',
      link: 'Explore language preparation',
      tasks: [
        ['a1', 'Complete A1–A2 German'],
        ['b1', 'Complete B1 German'],
        ['b2', 'Obtain the required B2 certificate']
      ]
    },
    {
      id: 'recognition',
      title: 'Recognition & documents',
      desc: 'Prepare your individual Anerkennung pathway.',
      href: '#/anerkennung/application',
      link: 'Explore the recognition roadmap',
      tasks: [
        ['authority', 'Identify the responsible recognition authority'],
        ['docs', 'Prepare the documents required by the authority'],
        ['apply', 'Submit your recognition application'],
        ['decision', 'Review the recognition decision']
      ]
    },
    {
      id: 'clinical',
      title: 'Clinical German & preparation',
      desc: 'Practise communication for everyday nursing work.',
      href: '#/volume/pflege',
      link: 'Open the Pflege Library',
      tasks: [
        ['terms', 'Practise common nursing terminology'],
        ['handover', 'Practise a structured Patientenübergabe'],
        ['documentation', 'Practise nursing documentation'],
        ['equipment', 'Review hospital equipment and local safety procedures']
      ]
    },
    {
      id: 'qualification',
      title: 'Professional authorisation',
      desc: 'Follow the pathway specified by your recognition authority.',
      href: '#/anerkennung/qualification',
      link: 'Explore qualification pathways',
      tasks: [
        ['path', 'Confirm whether a compensation measure is required'],
        ['measure', 'Complete the required exam or adaptation course, if applicable'],
        ['licence', 'Receive professional authorisation (Urkunde)']
      ]
    },
    {
      id: 'arrival',
      title: 'Moving & settling in',
      desc: 'Prepare the practical steps of working and living in Germany.',
      href: '#/article/germany/arrival',
      link: 'Explore the arrival guide',
      tasks: [
        ['contract', 'Review your employment contract'],
        ['permit', 'Confirm residence and work permission, if applicable'],
        ['housing', 'Arrange accommodation'],
        ['registration', 'Complete local registration and insurance arrangements']
      ]
    },
    {
      id: 'integration',
      title: 'Hospital integration',
      desc: 'Build confidence during your first months on the ward.',
      href: '#/article/pflege/station',
      link: 'Explore ward routines',
      tasks: [
        ['orientation', 'Complete your employer’s orientation'],
        ['mentor', 'Identify your mentor or onboarding contact'],
        ['feedback', 'Discuss learning goals and feedback with your team']
      ]
    }
  ];

  // Each task is [id, label]. Status is todo, done, or na.
  const ids = stages.flatMap(stage => stage.tasks.map(task => task[0]));
  const valid = ['todo', 'done', 'na'];
  let storageAvailable = true;
  let state = {};

  try {
    const saved = JSON.parse(localStorage.getItem(key) || '{}');
    if (saved && typeof saved === 'object') {
      for (const id of ids) {
        if (valid.includes(saved[id])) state[id] = saved[id];
      }
    }
  } catch {
    storageAvailable = false;
  }

  const value = id => state[id] || 'todo';

  function stats(list) {
    const done = list.filter(id => value(id) === 'done').length;
    const excluded = list.filter(id => value(id) === 'na').length;
    const applicable = list.length - excluded;
    return {
      done,
      excluded,
      applicable,
      pct: applicable ? Math.round(done / applicable * 100) : 0
    };
  }

  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(state));
      storageAvailable = true;
    } catch {
      storageAvailable = false;
    }
  }

  function stageMarkup(stage, index) {
    const tasks = stage.tasks.map(([id, label]) => {
      const checked = value(id) === 'done' ? 'checked' : '';
      return `<div class="passport-task"><label><input type="checkbox" data-task="${id}" ${checked}> <span>${label}</span></label><button type="button" class="passport-skip" data-skip="${id}">N/A</button></div>`;
    }).join('');
    const number = String(index + 1).padStart(2, '0');
    return `<details class="passport-stage" data-stage="${stage.id}"><summary><span class="passport-stamp" aria-hidden="true">${number}</span><span class="passport-stage-title">${stage.title}</span><strong class="passport-stage-count" aria-label="Stage progress"></strong><span class="passport-chevron" aria-hidden="true">⌄</span></summary><div class="passport-tasks">${tasks}</div><a class="text-link" href="${stage.href}">${stage.link} ↗</a></details>`;
  }

  window.serenityPassportPage = () => `<div class="passport-page" id="serenity-passport"><div class="page-head"><p class="eyebrow">SERENITY / MY NURSING JOURNEY</p><h2 class="passport-title">My Serenity Passport.</h2><p>Small steps. A new beginning.</p></div><section class="passport-overview" aria-labelledby="passport-overview-title"><div class="passport-overview-top"><div><p class="eyebrow" id="passport-overview-title">YOUR PROGRESS</p><p class="passport-summary" aria-live="polite"><strong id="passport-done">0</strong> <span>completed</span> · <strong id="passport-remaining">0</strong> <span>remaining</span> · <strong id="passport-excluded">0</strong> <span>not applicable</span></p></div><div class="passport-percent" id="passport-percent" aria-hidden="true">0%</div></div><progress id="passport-total" max="100" value="0" aria-label="Overall progress"></progress><div class="passport-next"><span><strong>Suggested next step:</strong> <span id="passport-next"></span></span><a id="passport-next-link" class="button secondary small" href="#/anerkennung">Open guide ↗</a></div></section><p class="notice">Personal checklist, not an official qualification or clinical assessment. Requirements vary.</p><div class="passport-grid">${stages.map(stageMarkup).join('')}</div><div class="passport-storage"><div><p id="passport-storage-status" role="status"></p><small>No account, identity documents or hospital access. Clearing browser data removes saved progress.</small></div><button type="button" class="button secondary small" id="passport-reset">Reset progress</button></div><p><a class="text-link" href="#/anerkennung">View the full roadmap ↗</a></p></div>`;

  function refresh(root) {
    const total = stats(ids);
    root.querySelector('#passport-done').textContent = total.done;
    root.querySelector('#passport-remaining').textContent = total.applicable - total.done;
    root.querySelector('#passport-excluded').textContent = total.excluded;
    root.querySelector('#passport-percent').textContent = total.applicable ? total.pct + '%' : '—';
    root.querySelector('#passport-total').value = total.pct;

    for (const stage of stages) {
      const taskIds = stage.tasks.map(task => task[0]);
      const stageStats = stats(taskIds);
      const card = root.querySelector('[data-stage="' + stage.id + '"]');
      card.querySelector('.passport-stage-count').textContent = stageStats.applicable
        ? stageStats.done + '/' + stageStats.applicable
        : '—';
      card.classList.toggle('is-complete', stageStats.applicable > 0 && stageStats.done === stageStats.applicable);
      card.querySelectorAll('input[data-task]').forEach(input => {
        const status = value(input.dataset.task);
        const task = input.closest('.passport-task');
        const skip = task.querySelector('[data-skip]');
        input.checked = status === 'done';
        input.disabled = status === 'na';
        task.dataset.status = status;
        skip.textContent = status === 'na' ? 'Undo skip' : 'N/A';
        skip.setAttribute('aria-pressed', String(status === 'na'));
      });
    }

    const nextStage = stages.find(stage => stage.tasks.some(task => value(task[0]) === 'todo'));
    const nextTask = nextStage?.tasks.find(task => value(task[0]) === 'todo');
    root.querySelector('#passport-next').textContent = nextTask?.[1] || 'No remaining applicable milestones.';
    const nextLink = root.querySelector('#passport-next-link');
    nextLink.hidden = !nextStage;
    if (nextStage) nextLink.href = nextStage.href;
    root.querySelector('#passport-storage-status').textContent = storageAvailable
      ? 'Progress is saved in this browser only.'
      : 'Browser storage is unavailable. Progress may be lost when you reload.';
  }

  window.serenityPassportMount = () => {
    const root = document.querySelector('#serenity-passport');
    if (!root) return;
    refresh(root);

    root.addEventListener('change', event => {
      const id = event.target.dataset.task;
      if (!ids.includes(id)) return;
      state[id] = event.target.checked ? 'done' : 'todo';
      save();
      refresh(root);
    });

    root.addEventListener('click', event => {
      const button = event.target.closest('[data-skip]');
      if (!button || !ids.includes(button.dataset.skip)) return;
      const id = button.dataset.skip;
      state[id] = value(id) === 'na' ? 'todo' : 'na';
      save();
      refresh(root);
    });

    // Keep one stage open at a time.
    root.addEventListener('toggle', event => {
      const opened = event.target;
      if (!opened.matches('details.passport-stage') || !opened.open) return;
      root.querySelectorAll('details.passport-stage[open]').forEach(details => {
        if (details !== opened) details.open = false;
      });
    }, true);

    root.querySelector('#passport-reset').addEventListener('click', () => {
      const question = document.documentElement.lang === 'de'
        ? 'Möchtest du deinen gesamten Fortschritt zurücksetzen?'
        : 'Reset all your saved Passport progress?';
      if (!window.confirm(question)) return;
      state = {};
      save();
      refresh(root);
    });
  };
})();
