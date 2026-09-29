"""Original grade-by-grade study shelves; official catalog links are informational."""
from pathlib import Path
from html import escape as h
import json
from egyptian_extra_topics import EXTRAS
from topic_models import topic_model
root=Path(__file__).parent
out=root/'books';out.mkdir(exist_ok=True)
tracks={
'early':[
('Numbers and place value|الأعداد والقيمة المكانية','Counting numbers|العدّ وقراءة الأعداد','Tens and ones|العشرات والآحاد','Comparing numbers|مقارنة الأعداد'),
('Addition|الجمع','Adding with objects|الجمع باستخدام النماذج','Mental addition|الجمع الذهني','Addition word problems|مسائل الجمع الكلامية'),
('Subtraction|الطرح','Taking away|الطرح باستخدام النماذج','Subtracting with a number line|الطرح على خط الأعداد','Subtraction word problems|مسائل الطرح الكلامية'),
('Groups and multiplication|المجموعات والضرب','Equal groups|المجموعات المتساوية','Repeated addition|الجمع المتكرر','Arrays|المصفوفات'),
('Measurement|القياس','Comparing lengths|مقارنة الأطوال','Time and calendars|الوقت والتقويم','Money and values|النقود والقيم'),
('Shapes and data|الأشكال والبيانات','Two-dimensional shapes|الأشكال المستوية','Three-dimensional shapes|المجسمات','Pictographs|التمثيل بالصور')],
'upper':[
('Whole numbers|الأعداد الكلية','Place value|القيمة المكانية','Rounding|التقريب','Factors and multiples|العوامل والمضاعفات'),
('Operations|العمليات الحسابية','Multi-digit multiplication|ضرب الأعداد','Long division|القسمة المطولة','Order of operations|ترتيب العمليات'),
('Fractions|الكسور','Equivalent fractions|الكسور المتكافئة','Adding fractions|جمع الكسور','Multiplying fractions|ضرب الكسور'),
('Decimals and percent|الأعداد العشرية والنسبة المئوية','Decimal place value|القيمة المكانية العشرية','Decimal operations|عمليات الأعداد العشرية','Percent of a quantity|النسبة المئوية من كمية'),
('Geometry and measurement|الهندسة والقياس','Angles|الزوايا','Area and perimeter|المساحة والمحيط','Volume|الحجم'),
('Data and reasoning|البيانات والاستدلال','Reading graphs|قراءة الرسوم البيانية','Mean and median|المتوسط والوسيط','Multi-step problems|المسائل متعددة الخطوات')],
'middle':[
('Numbers and operations|الأعداد والعمليات','Integers|الأعداد الصحيحة','Rational numbers|الأعداد النسبية','Exponents|الأسس'),
('Expressions and equations|التعبيرات والمعادلات','Algebraic expressions|التعبيرات الجبرية','Linear equations|المعادلات الخطية','Inequalities|المتباينات'),
('Ratio and proportion|النسبة والتناسب','Unit rates|معدل الوحدة','Proportions|التناسب','Percent change|التغير المئوي'),
('Functions and graphs|الدوال والتمثيل البياني','Coordinate plane|المستوى الإحداثي','Linear graphs|التمثيل البياني الخطي','Slope|الميل'),
('Geometry|الهندسة','Triangle angles|زوايا المثلث','Similarity|التشابه','Pythagorean theorem|نظرية فيثاغورس'),
('Statistics and probability|الإحصاء والاحتمال','Data displays|عرض البيانات','Probability|الاحتمال','Sampling and inference|العينات والاستدلال')],
'secondary':[
('Algebra and equations|الجبر والمعادلات','Linear systems|أنظمة المعادلات الخطية','Quadratic equations|المعادلات التربيعية','Polynomial expressions|تعبيرات كثيرة الحدود'),
('Functions|الدوال','Function notation|ترميز الدوال','Graph transformations|تحويلات الرسوم','Inverse functions|الدوال العكسية'),
('Geometry and trigonometry|الهندسة وحساب المثلثات','Congruence and proof|التطابق والبرهان','Right triangle trigonometry|مثلثات القائمة','Circle properties|خصائص الدائرة'),
('Advanced algebra|الجبر المتقدم','Radicals|الجذور','Exponential models|النماذج الأسية','Logarithms|اللوغاريتمات'),
('Sequences and calculus foundations|المتتابعات ومدخل التفاضل','Sequences|المتتابعات','Limits|النهايات','Rates of change|معدلات التغير'),
('Probability and statistics|الاحتمال والإحصاء','Counting methods|طرق العد','Probability distributions|التوزيعات الاحتمالية','Statistical inference|الاستدلال الإحصائي')]
}
models={
'early':('Use objects, drawings, or a number line. Count carefully, then check the result.','استخدم أدوات أو رسماً أو خط الأعداد. عدّ بعناية ثم تحقق من النتيجة.','Start with 8 objects and add 4: 8 + 4 = 12.','ابدأ بـ٨ عناصر ثم أضف ٤: ٨ + ٤ = ١٢.','Represent 6 + 5 with a drawing and explain the total.','مثّل ٦ + ٥ برسم واشرح الناتج.'),
'upper':('Write the quantities clearly, choose the matching operation, and estimate before calculating.','اكتب الكميات بوضوح، واختر العملية المناسبة، وقدّر الناتج قبل الحساب.','Three quarters of 20 is (3 ÷ 4) × 20 = 15.','ثلاثة أرباع ٢٠ تساوي (٣ ÷ ٤) × ٢٠ = ١٥.','Find two fifths of 30 and justify your method.','أوجد خمسي ٣٠ وبرّر طريقتك.'),
'middle':('Represent an unknown with a variable, use equivalent steps, and verify by substitution.','مثّل المجهول بمتغير، واستخدم خطوات متكافئة، وتحقق بالتعويض.','For x + 7 = 19, subtract 7 from both sides; x = 12.','في س + ٧ = ١٩، اطرح ٧ من الطرفين؛ س = ١٢.','Solve y + 9 = 24 and check your answer.','حل ص + ٩ = ٢٤ وتحقق من إجابتك.'),
'secondary':('State the relationship, transform it using valid algebra, and test the result in context.','حدّد العلاقة، وحوّلها بخطوات جبرية صحيحة، واختبر الناتج في سياق المسألة.','x² − 5x + 6 = (x − 2)(x − 3), so the zeros are 2 and 3.','س² − ٥س + ٦ = (س − ٢)(س − ٣)، إذن الجذران ٢ و٣.','Solve x² − 7x + 12 = 0 and check by substitution.','حل س² − ٧س + ١٢ = ٠ ثم تحقق بالتعويض.')}
sources={
'egyptian':('Egyptian Ministry of Education','وزارة التربية والتعليم المصرية','https://ellibrary.moe.gov.eg/books/'),
'saudi':('Saudi Ministry of Education','وزارة التعليم السعودية','https://www.moe.gov.sa/ar/knowledgecenter/eservices/pages/courses.aspx'),
'british':('Cambridge International Mathematics','رياضيات كامبريدج الدولية','https://www.cambridgeinternational.org/programmes-and-qualifications/maths/')}
css='''*{box-sizing:border-box}body{margin:0;background:#f2f7f8;color:#12334a;font:16px/1.65 system-ui,Arial,sans-serif}header{background:#0a2a3e;padding:17px max(20px,calc((100vw - 1100px)/2))}a{color:#126372}header a{color:#fff;text-decoration:none;font-weight:800}main{max-width:1100px;margin:auto;padding:36px 20px 75px}h1{font-size:clamp(2rem,4vw,3.1rem);line-height:1.18;margin:5px 0 14px}h2{line-height:1.3}.hero{background:linear-gradient(115deg,#0e344e,#0d7682);color:#fff;border-radius:12px 45px 12px 12px;padding:32px;margin-bottom:24px}.hero p{color:#d9f3f4}.tag{font-size:.8rem;font-weight:900;letter-spacing:.09em;color:#0a8986}.hero .tag{color:#f6c978}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:18px 0 32px}.card{display:block;text-decoration:none;color:#163449;background:#fff;border:1px solid #d7e6e9;border-radius:12px 24px 12px 12px;padding:20px;min-height:135px;box-shadow:0 7px 20px #1b3c5b0b}.card:hover{border-color:#098e8d;transform:translateY(-2px)}.card b{display:block;font-size:1.12rem;margin:7px 0}.card small{color:#50707d}.note,.content{background:#fff;border:1px solid #d7e6e9;border-radius:14px;padding:19px 22px;margin:18px 0}.note{border-inline-start:4px solid #16a39b}.bar{display:flex;gap:10px;flex-wrap:wrap;margin:20px 0}.bar a,.bar button{background:#145d76;color:white;padding:9px 15px;border:0;border-radius:9px;text-decoration:none;font:750 1rem system-ui;cursor:pointer}textarea{display:block;width:100%;min-height:110px;border:1px solid #a7c4cb;border-radius:10px;padding:12px;font:inherit}summary{cursor:pointer;font-weight:800}section[id]{scroll-margin-top:20px}@media(max-width:750px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:500px){.grid{grid-template-columns:1fr}.hero{padding:22px}}@media print{header,.bar{display:none}body{background:#fff}.content{break-inside:avoid}}'''
def split(s,lang):
 a,b=s.split('|');return a if lang=='en' else b
def page(title,body,lang):
 result=f'<!doctype html><html lang="{lang}" dir="{"rtl" if lang=="ar" else "ltr"}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{h(title)} · MR AHMED HOSNY</title><style>{css}</style><header><a href="/">{("← Home" if lang=="en" else "← الرئيسية")}</a></header><main>{body}</main>'
 return result.translate(str.maketrans('٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹','01234567890123456789')) if lang=='ar' else result
def card(url,label,sub):return f'<a class="card" href="{url}"><span class="tag">{h(sub)}</span><b>{h(label)}</b><small>{("Open →" if "/en/" in url else "افتح ←")}</small></a>'
counts={}
for curriculum in sources:
 name_en,name_ar,source=sources[curriculum]
 grades=list(range(1,13)) if curriculum!='british' else list(range(1,10))+[10,11,12]
 languages=['en'] if curriculum=='british' else ['ar','en']
 for lang in languages:
  prefix=f'{curriculum}-{lang}'
  stage_cards=[]
  stages=[('Primary','المرحلة الابتدائية',range(1,7)),('Lower Secondary','المرحلة المتوسطة' if curriculum=='saudi' else 'المرحلة الإعدادية',range(7,10)),('Upper Secondary','المرحلة الثانوية',range(10,13))]
  for stage_en,stage_ar,subset in stages:
   key='primary' if stage_en=='Primary' else 'middle' if stage_en=='Lower Secondary' else 'secondary'
   stage_slug=stage_en.lower().replace(' ','-')
   stage_url=f'/books/{prefix}-{stage_slug}.html'
   stage_cards.append(card(stage_url,stage_en if lang=='en' else stage_ar,'6 books' if key=='primary' else '3 books'))
   book_cards=[]
   for grade in subset:
    track='early' if grade<=3 else 'upper' if grade<=6 else key
    book_label=(f'Stage {grade}' if curriculum=='british' and grade<=9 else f'Grade {grade}') if lang=='en' else f'الصف {grade}'
    if curriculum=='british' and grade==10:book_label='Cambridge IGCSE Mathematics (0580) study guide'
    if curriculum=='british' and grade==11:book_label='Cambridge AS Mathematics (9709) study guide'
    if curriculum=='british' and grade==12:book_label='Cambridge A Level Mathematics (9709) study guide'
    book_url=f'/books/{prefix}-g{grade}.html'
    book_cards.append(card(book_url,book_label,stage_en if lang=='en' else stage_ar))
    chapters=[]
    for ci,unit in enumerate(tracks[track],1):
     chapter=split(unit[0],lang)
     url=f'/books/{prefix}-g{grade}-c{ci}.html'
     chapters.append(card(url,chapter,(f'Chapter {ci}' if lang=='en' else f'الفصل {ci}')))
     lessons=[]
     entries=list(unit[1:])+(EXTRAS[track][ci-1] if curriculum=='egyptian' else [])
     for li,entry in enumerate(entries,1):
      title=split(entry,lang)
      detail_url=f'/books/{prefix}-g{grade}-c{ci}-l{li}.html'
      lessons.append(card(detail_url,title,(f'Lesson {li}' if lang=='en' else f'الدرس {li}')))
      idea,example,practice=topic_model(track,ci,lang)
      body=f'<div class="tag">{h(book_label)} / {h(chapter)}</div><h1>{h(title)}</h1><div class="note">{("Original companion lesson. Refer to the official book for its exact chapter and exercise numbering." if lang=="en" else "درس مساعد من إعداد الموقع. ارجع إلى الكتاب الرسمي لترقيم فصوله وتدريباته المطابق لطبعتك.")}</div>'
      headers=('Learning goal','Explanation','Worked example','Try it','Classroom activity') if lang=='en' else ('هدف التعلم','الشرح','مثال محلول','تدرّب','نشاط صفي')
      body+=f'<section class="content"><h2>{headers[0]}</h2><p>{("Explore" if lang=="en" else "استكشف")} {h(title)}.</p></section><section class="content"><h2>{headers[1]}</h2><p>{h(idea)}</p></section><section class="content"><h2>{headers[2]}</h2><p>{h(example)}</p></section><section class="content"><h2>{headers[3]}</h2><p>{h(practice)}</p><textarea aria-label="Response"></textarea></section><section class="content"><h2>{headers[4]}</h2><p>{("Represent the idea with a diagram and explain how changing one value changes the result." if lang=="en" else "مثّل الفكرة برسم، واشرح كيف يؤثر تغيير إحدى القيم في النتيجة.")}</p></section>'
      body+=f'<div class="bar"><a href="{url}">{("← Chapter index" if lang=="en" else "← فهرس الفصل")}</a><button onclick="window.print()">{("Print / save PDF" if lang=="en" else "طباعة / حفظ PDF")}</button></div>'
      (out/detail_url.rsplit('/',1)[1]).write_text(page(title,body,lang))
     body=f'<div class="tag">{h(book_label)}</div><h1>{h(chapter)}</h1><div class="bar"><a href="{book_url}">{("← Book" if lang=="en" else "← الكتاب")}</a></div><div class="grid">{"".join(lessons)}</div>'
     (out/url.rsplit('/',1)[1]).write_text(page(chapter,body,lang))
    note=('An original mathematics study guide organized by themes. The publisher’s chapter numbering may differ by edition; use the official catalog to check your textbook.' if lang=='en' else 'دليل دراسة أصلي منظّم حسب الموضوعات. قد يختلف ترتيب فصول الكتاب الرسمي حسب الطبعة؛ تحقق من فهرس كتابك في المصدر الرسمي.')
    body=f'<div class="hero"><div class="tag">{h(name_en if lang=="en" else name_ar)}</div><h1>{h(book_label)}</h1><p>{h(stage_en if lang=="en" else stage_ar)}</p></div><div class="note">{h(note)} <a href="{source}" target="_blank" rel="noopener">{("Official catalog ↗" if lang=="en" else "الكتب الرسمية ↗")}</a></div><div class="grid">{"".join(chapters)}</div><div class="bar"><a href="{stage_url}">{("← Stage" if lang=="en" else "← المرحلة")}</a></div>'
    (out/book_url.rsplit('/',1)[1]).write_text(page(book_label,body,lang))
   body=f'<div class="hero"><div class="tag">{h(name_en if lang=="en" else name_ar)}</div><h1>{h(stage_en if lang=="en" else stage_ar)}</h1><p>{("Select a study guide" if lang=="en" else "اختر دليل الصف")}</p></div><div class="grid">{"".join(book_cards)}</div><div class="bar"><a href="/books/{prefix}-series.html">{("← All stages" if lang=="en" else "← جميع المراحل")}</a></div>'
   (out/stage_url.rsplit('/',1)[1]).write_text(page(stage_en if lang=='en' else stage_ar,body,lang))
  body=f'<div class="hero"><div class="tag">MR AHMED HOSNY</div><h1>{h(name_en if lang=="en" else name_ar)}</h1><p>{("Choose a stage, then a grade, chapter, and lesson." if lang=="en" else "اختر المرحلة، ثم الصف والكتاب والفصل والدرس.")}</p></div><div class="note">{("These are original study guides arranged alongside the curriculum, not official textbook reproductions." if lang=="en" else "هذه أدلة تعليمية أصلية مرتبة بجوار المنهج، وليست نسخًا من الكتب المدرسية الرسمية.")} <a href="{source}" target="_blank" rel="noopener">{("Official source ↗" if lang=="en" else "المصدر الرسمي ↗")}</a></div><div class="grid">{"".join(stage_cards)}</div>'
  if curriculum!='british':body+=f'<div class="bar"><a href="/books/{curriculum}-{"ar" if lang=="en" else "en"}-series.html">{("العربية" if lang=="en" else "English")}</a></div>'
  if curriculum=='british':body+=f'<div class="note"><a href="https://www.pearson.com/international-schools/british-curriculum/secondary-curriculum/International-GCSE/mathematics.html" target="_blank" rel="noopener">Pearson Edexcel International GCSE Mathematics A — Student Books 1 and 2 ↗</a></div>'
  (out/f'{prefix}-series.html').write_text(page(name_en if lang=='en' else name_ar,body,lang))
 counts[prefix]=len(grades)*6*(6 if curriculum=='egyptian' else 3)
print('Curriculum shelves:',counts,'lesson pages',sum(counts.values()))
