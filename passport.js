/* Serenity Passport: self-reported learning milestones, stored on this device only. */
(() => {
  'use strict';
  const key = 'serenity-passport-v1';
  const stages = [
    {id:'language',title:'German language',desc:'Build the language foundation for nursing in Germany.',href:'#/anerkennung/language',link:'Explore language preparation',tasks:[['a1','Complete A1–A2 German'],['b1','Complete B1 German'],['b2','Obtain the required B2 certificate']]},
    {id:'recognition',title:'Recognition & documents',desc:'Prepare your individual Anerkennung pathway.',href:'#/anerkennung/application',link:'Explore the recognition roadmap',tasks:[['authority','Identify the responsible recognition authority'],['docs','Prepare the documents required by the authority'],['apply','Submit your recognition application'],['decision','Review the recognition decision']]},
    {id:'clinical',title:'Clinical German & preparation',desc:'Practise communication for everyday nursing work.',href:'#/volume/pflege',link:'Open the Pflege Library',tasks:[['terms','Practise common nursing terminology'],['handover','Practise a structured Patientenübergabe'],['documentation','Practise nursing documentation'],['equipment','Review hospital equipment and local safety procedures']]},
    {id:'qualification',title:'Professional authorisation',desc:'Follow the pathway specified by your recognition authority.',href:'#/anerkennung/qualification',link:'Explore qualification pathways',tasks:[['path','Confirm whether a compensation measure is required'],['measure','Complete the required exam or adaptation course, if applicable'],['licence','Receive professional authorisation (Urkunde)']]},
    {id:'arrival',title:'Moving & settling in',desc:'Prepare the practical steps of working and living in Germany.',href:'#/article/germany/arrival',link:'Explore the arrival guide',tasks:[['contract','Review your employment contract'],['permit','Confirm residence and work permission, if applicable'],['housing','Arrange accommodation'],['registration','Complete local registration and insurance arrangements']]},
    {id:'integration',title:'Hospital integration',desc:'Build confidence during your first months on the ward.',href:'#/article/pflege/station',link:'Explore ward routines',tasks:[['orientation','Complete your employer’s orientation'],['mentor','Identify your mentor or onboarding contact'],['feedback','Discuss learning goals and feedback with your team']]}
  ];
  const ids = stages.flatMap(s=>s.tasks.map(t=>t[0]));
  const valid = ['todo','done','na'];
  let storageAvailable=true;
  let state={};
  try {
    const saved=JSON.parse(localStorage.getItem(key)||'{}');
    if(saved && typeof saved==='object') for(const id of ids) if(valid.includes(saved[id])) state[id]=saved[id];
  } catch { storageAvailable=false; }
  const value=id=>state[id]||'todo';
  const stats=list=>{
    const done=list.filter(id=>value(id)==='done').length;
    const excluded=list.filter(id=>value(id)==='na').length;
    const applicable=list.length-excluded;
    return {done,excluded,applicable,pct:applicable?Math.round(done/applicable*100):0};
  };
  const save=()=>{
    try {localStorage.setItem(key,JSON.stringify(state));storageAvailable=true;}
    catch {storageAvailable=false;}
  };
  const choices=[['todo','To do'],['done','Completed'],['na','Not applicable']];
  function stageMarkup(s,i){
    return `<article class="passport-stage" data-stage="${s.id}"><header><span class="passport-stamp" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><div><h2>${s.title}</h2><p>${s.desc}</p></div><strong class="passport-stage-count" aria-label="Stage progress"></strong></header><div class="passport-stage-meter"><progress max="100" value="0" aria-label="Stage progress"></progress></div><div class="passport-tasks">${s.tasks.map(([id,label])=>`<div class="passport-task"><label for="passport-${id}">${label}</label><select id="passport-${id}" data-task="${id}">${choices.map(([v,t])=>`<option value="${v}"${value(id)===v?' selected':''}>${t}</option>`).join('')}</select></div>`).join('')}</div><a class="text-link" href="${s.href}">${s.link} ↗</a></article>`;
  }
  window.serenityPassportPage=()=>`<div class="shell passport-page" id="serenity-passport"><div class="page-head"><p class="eyebrow">SERENITY / MY NURSING JOURNEY</p><h1>My Serenity Passport.</h1><p>Your journey from international nurse to life on the German ward. Track your own milestones, one step at a time.</p></div><section class="passport-overview" aria-labelledby="passport-overview-title"><div class="passport-overview-top"><div><p class="eyebrow">MY JOURNEY</p><h2 id="passport-overview-title">Your preparation progress</h2><p class="passport-summary" aria-live="polite"><strong id="passport-done">0</strong> <span>completed</span> · <strong id="passport-remaining">0</strong> <span>remaining</span> · <strong id="passport-excluded">0</strong> <span>not applicable</span></p></div><div class="passport-percent" id="passport-percent" aria-hidden="true">0%</div></div><progress id="passport-total" max="100" value="0" aria-label="Overall progress"></progress><div class="passport-next"><span><strong>Suggested next step:</strong> <span id="passport-next"></span></span><a id="passport-next-link" class="button secondary small" href="#/anerkennung">Open guide ↗</a></div></section><p class="notice">This is a personal, self-reported preparation tracker, not an official passport, qualification assessment or proof of clinical competence. Requirements and the order of steps vary. Mark a task not applicable only if it does not apply to your individual pathway.</p><div class="passport-grid">${stages.map(stageMarkup).join('')}</div><div class="passport-storage"><div><p id="passport-storage-status" role="status"></p><small>No account, identity documents or hospital access. Clearing browser data removes saved progress.</small></div><button type="button" class="button secondary small" id="passport-reset">Reset progress</button></div><p><a class="text-link" href="#/anerkennung">View the full roadmap ↗</a></p></div>`;
  function refresh(root){
    const total=stats(ids);
    root.querySelector('#passport-done').textContent=total.done;
    root.querySelector('#passport-remaining').textContent=total.applicable-total.done;
    root.querySelector('#passport-excluded').textContent=total.excluded;
    root.querySelector('#passport-percent').textContent=total.applicable?total.pct+'%':'—';
    root.querySelector('#passport-total').value=total.pct;
    for(const s of stages){
      const a=stats(s.tasks.map(t=>t[0])), card=root.querySelector('[data-stage="'+s.id+'"]');
      card.querySelector('.passport-stage-count').textContent=a.applicable?a.done+'/'+a.applicable:'—';
      card.querySelector('progress').value=a.pct;
      card.classList.toggle('is-complete',a.applicable>0&&a.done===a.applicable);
      card.querySelectorAll('select').forEach(el=>{el.value=value(el.dataset.task);el.dataset.status=el.value;});
    }
    const next=stages.find(s=>s.tasks.some(t=>value(t[0])==='todo'));
    const nextLabel=next?.tasks.find(t=>value(t[0])==='todo')?.[1];
    root.querySelector('#passport-next').textContent=nextLabel||'No remaining applicable milestones.';
    const nextLink=root.querySelector('#passport-next-link');
    nextLink.hidden=!next;
    if(next)nextLink.href=next.href;
    root.querySelector('#passport-storage-status').textContent=storageAvailable?'Progress is saved in this browser only.':'Browser storage is unavailable. Progress may be lost when you reload.';
  }
  window.serenityPassportMount=()=>{
    const root=document.querySelector('#serenity-passport');
    if(!root)return;
    refresh(root);
    root.addEventListener('change',e=>{
      const id=e.target.dataset.task;
      if(!ids.includes(id)||!valid.includes(e.target.value))return;
      state[id]=e.target.value;
      save();refresh(root);
    });
    root.querySelector('#passport-reset').addEventListener('click',()=>{
      if(!window.confirm(document.documentElement.lang==='de'?'Möchtest du deinen gesamten Fortschritt zurücksetzen?':'Reset all your saved Passport progress?'))return;
      state={};save();refresh(root);
    });
  };
})();
