(() => {
  const $ = s => document.querySelector(s);
  const params = new URLSearchParams(location.search);
  let lang = params.get('lang') === 'ar' ? 'ar' : 'en';
  const apply = () => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = (lang === 'ar' ? 'للمعلمين والمدارس' : 'For Teachers & Schools') + ' | MR AHMED HOSNY';
    document.querySelectorAll('[data-en][data-ar]').forEach(el => { el.textContent = el.dataset[lang]; });
    $('#teacherLang').textContent = lang === 'ar' ? 'English' : 'العربية';
    $('#homeLink').textContent = lang === 'ar' ? 'الرئيسية' : 'Home';
    $('#footerHome').textContent = lang === 'ar' ? 'العودة للتعلم ↗' : 'Back to learning ↗';
    $('#topicInput').placeholder = lang === 'ar' ? 'مثال: الصف 6، الكسور' : 'e.g. Grade 6, fractions';
  };
  $('#teacherLang').addEventListener('click', () => { lang = lang === 'en' ? 'ar' : 'en'; history.replaceState(null, '', lang === 'ar' ? '?lang=ar' : location.pathname); apply(); });
  document.querySelectorAll('[data-plan]').forEach(a => a.addEventListener('click', () => { $('#planSelect').value = a.dataset.plan; }));
  $('#requestForm').addEventListener('submit', e => {
    e.preventDefault();
    const plan = $('#planSelect').selectedOptions[0].dataset[lang];
    const curriculum = $('#curriculumSelect').selectedOptions[0].dataset[lang];
    const topic = $('#topicInput').value.trim();
    if (!topic) return;
    const msg = lang === 'ar' ? `مرحبًا، أريد الاستفسار عن ${plan}. المنهج: ${curriculum}. المرحلة/الموضوع: ${topic}. أرجو توضيح المحتوى والسعر وطريقة التسليم.` : `Hello, I would like to ask about the ${plan}. Curriculum: ${curriculum}. Grade/topic: ${topic}. Please share the contents, price and delivery details.`;
    window.open('https://wa.me/966545001246?text=' + encodeURIComponent(msg), '_blank', 'noopener,noreferrer');
  });
  apply();
})();
