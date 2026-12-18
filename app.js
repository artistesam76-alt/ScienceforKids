'use strict';
let DATA = [], activeSubject = 'all', lang = 'fr', deferredPrompt = null;
const $ = s => document.querySelector(s);
const app = $('#app');
const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const isFr = () => lang === 'fr';
const subjectName = s => isFr() ? s.name : s.nameAr;
const lessonName = l => isFr() ? l.title : l.titleAr;
const field = (l, key) => isFr() ? (l[key] ?? '') : (l[key + 'Ar'] ?? '');
function setLanguage() {
  document.documentElement.lang = lang;
  document.documentElement.dir = isFr() ? 'ltr' : 'rtl';
  app.classList.toggle('rtl', !isFr());
  $('#langBtn').textContent = isFr() ? 'العربية' : 'Français';
  document.querySelectorAll('[data-fr]').forEach(el => { el.innerHTML = isFr() ? el.dataset.fr : el.dataset.ar; });
  $('#search').placeholder = isFr() ? 'Rechercher une leçon…' : 'ابحث عن درس…';
  $('#installBtn').textContent = isFr() ? 'Installer' : 'تثبيت';
  renderSubjects(); renderLessons();
}
function renderSubjects() {
  const total = DATA.reduce((n, s) => n + s.lessons.length, 0);
  const all = isFr() ? 'Toutes les matières' : 'كل المواد';
  const unit = isFr() ? 'leçons' : 'درساً';
  $('#subjects').innerHTML = `<button class="subject ${activeSubject === 'all' ? 'active' : ''}" data-id="all"><span class="emoji">📚</span><b>${all}</b><small>${total} ${unit}</small></button>` + DATA.map(s => `<button class="subject ${activeSubject === s.id ? 'active' : ''}" data-id="${esc(s.id)}"><span class="emoji">${esc(s.emoji)}</span><b>${esc(subjectName(s))}</b><small>${s.lessons.length} ${unit}</small></button>`).join('');
  document.querySelectorAll('.subject').forEach(b => b.addEventListener('click', () => { activeSubject = b.dataset.id; renderSubjects(); renderLessons(); }));
}
function renderLessons() {
  const query = $('#search').value.trim().toLocaleLowerCase();
  const rows = DATA.filter(s => activeSubject === 'all' || s.id === activeSubject)
    .flatMap(s => s.lessons.map(l => ({s,l})))
    .filter(({s,l}) => !query || [l.title,l.titleAr,s.name,s.nameAr].join(' ').toLocaleLowerCase().includes(query));
  $('#listTitle').textContent = activeSubject === 'all' ? (isFr() ? 'Toutes les leçons' : 'كل الدروس') : subjectName(DATA.find(s => s.id === activeSubject));
  $('#resultCount').textContent = rows.length + (isFr() ? ' leçons' : ' درساً');
  $('#lessons').innerHTML = rows.map(({s,l}) => `<button class="lesson" data-id="${esc(l.id)}"><span class="lesson-num">${String(l.number).padStart(2,'0')}</span><span><b>${esc(lessonName(l))}</b><small>${esc(subjectName(s))} · ${isFr() ? 'Cours approfondi · exemple · exercice · quiz' : 'شرح مفصل · مثال · تمرين · اختبار'}</small></span>${localStorage.getItem('done-'+l.id) ? '<span class="done">✓</span>' : ''}</button>`).join('') || `<p>${isFr() ? 'Aucun résultat.' : 'لا توجد نتائج.'}</p>`;
  document.querySelectorAll('.lesson').forEach(b => b.addEventListener('click', () => openLesson(b.dataset.id)));
}
function section(title, body, icon='📘', extra='') {
  if (!body) return '';
  return `<section class="lesson-section"><h3>${icon} ${title}</h3><div class="panel ${extra}"><p>${esc(body).replace(/\n/g,'<br>')}</p></div></section>`;
}
function openLesson(id) {
  const subject = DATA.find(s => s.lessons.some(l => l.id === id));
  const lesson = subject.lessons.find(l => l.id === id);
  const fr = isFr();
  const t = fr ? {goal:'Objectif d’apprentissage',course:'Comprendre le concept',deep:'Pour aller plus loin',example:'Exemple expliqué',method:'Méthode de résolution',application:'Dans la vie réelle',exercise:'Exercice à résoudre',answer:'Afficher la correction',quiz:'Vérifie tes connaissances',reflection:'Question de réflexion',safety:'Sécurité et bonnes pratiques',done:'Marquer cette leçon comme terminée',good:'Bonne réponse !',bad:'Pas tout à fait. Relis le cours et consulte la correction.',completed:'Leçon terminée ✓'} : {goal:'هدف التعلم',course:'فهم المفهوم',deep:'للتعمق أكثر',example:'مثال توضيحي',method:'منهجية الحل',application:'في الحياة اليومية',exercise:'تمرين للتطبيق',answer:'إظهار التصحيح',quiz:'اختبر معلوماتك',reflection:'سؤال للتفكير',safety:'السلامة والممارسات الجيدة',done:'وضع علامة إتمام الدرس',good:'إجابة صحيحة!',bad:'ليست الإجابة الصحيحة. راجع الدرس والتصحيح.',completed:'تم إكمال الدرس ✓'};
  $('#modalContent').innerHTML = `<div class="lesson-tag">${esc(subject.emoji)} ${esc(subjectName(subject).toUpperCase())} · ${fr ? 'LEÇON' : 'الدرس'} ${lesson.number} / ${subject.lessons.length}</div>
    <h2 id="modalTitle">${esc(lessonName(lesson))}</h2>
    ${section(t.goal, field(lesson,'goal'),'🎯')}
    ${section(t.course, field(lesson,'body'),'📖')}
    ${section(t.deep, field(lesson,'deepening'),'🔎')}
    ${section(t.example, field(lesson,'example'),'💡')}
    ${section(t.method, field(lesson,'methodText'),'🧭')}
    ${section(t.application, field(lesson,'application'),'🌍')}
    <section class="lesson-section"><h3>✍️ ${t.exercise}</h3><div class="panel"><p>${esc(field(lesson,'exercise'))}</p><button class="reveal" id="showAnswer">${t.answer}</button><div id="answer" class="answer hidden">${esc(field(lesson,'solution'))}</div></div></section>
    ${section(t.reflection, field(lesson,'reflection'),'🤔')}
    ${section(t.safety, field(lesson,'safetyNoteText'),'🛡️')}
    <section class="lesson-section"><h3>🧠 ${t.quiz}</h3><p>${esc(field(lesson,'question'))}</p><div id="options">${(fr ? lesson.options : lesson.optionsAr).map((o,i)=>`<button class="quiz-option" data-i="${i}">${esc(o)}</button>`).join('')}</div><div id="quizFeedback" aria-live="polite"></div><div class="progressline"><span id="progress"></span></div></section>
    <button class="reveal" id="markDone">${t.done}</button>`;
  $('#modal').classList.remove('hidden');
  $('#showAnswer').onclick = () => $('#answer').classList.toggle('hidden');
  document.querySelectorAll('.quiz-option').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('.quiz-option').forEach(x => x.disabled = true);
    const good = Number(button.dataset.i) === lesson.correct;
    button.classList.add(good ? 'correct' : 'wrong');
    $('#quizFeedback').innerHTML = `<div class="answer">${good ? t.good : t.bad}<br>${esc(field(lesson,'solution'))}</div>`;
    $('#progress').style.width = good ? '100%' : '35%';
  }));
  $('#markDone').onclick = () => { localStorage.setItem('done-'+lesson.id,'1'); renderLessons(); $('#markDone').textContent = t.completed; $('#markDone').disabled = true; };
}
function closeModal() { $('#modal').classList.add('hidden'); }
$('#closeModal').addEventListener('click', closeModal);
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
$('#search').addEventListener('input', renderLessons);
$('#langBtn').addEventListener('click', () => { lang = isFr() ? 'ar' : 'fr'; setLanguage(); if (!$('#modal').classList.contains('hidden')) closeModal(); });
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredPrompt = e; $('#installBtn').classList.remove('hidden'); });
$('#installBtn').addEventListener('click', async () => { if (deferredPrompt) { deferredPrompt.prompt(); deferredPrompt = null; $('#installBtn').classList.add('hidden'); } });
fetch('./lessons.json').then(r => { if (!r.ok) throw new Error('lessons.json'); return r.json(); }).then(data => { DATA = data; const count = DATA.reduce((n,s) => n+s.lessons.length,0); $('#lessonCount').textContent = count; renderSubjects(); setLanguage(); }).catch(() => { $('#lessons').textContent = isFr() ? 'Impossible de charger les leçons. Vérifie que lessons.json est à côté de index.html.' : 'تعذر تحميل الدروس. تحقق من وجود ملف lessons.json بجانب index.html.'; });
if ('serviceWorker' in navigator) window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
