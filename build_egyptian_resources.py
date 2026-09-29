"""Original supporting materials for the Egyptian study paths, in separate languages."""
from pathlib import Path
from html import escape as H
import json,zipfile,re
from pptx import Presentation
from pptx.util import Inches,Pt
from pptx.enum.shapes import MSO_CONNECTOR
from pptx.dml.color import RGBColor
from build_curriculum_shelves import tracks,models,split
from topic_models import topic_model
from egyptian_extra_topics import EXTRAS
from lesson_extras import explanation,generator
root=Path(__file__).parent
for folder in ('presentations','worksheets','exams','activities','lesson-games'):(root/folder).mkdir(exist_ok=True)
answer_keys={}
tr=str.maketrans('٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹','01234567890123456789')
def txt(s,lang):return s.translate(tr) if lang=='ar' else s
def html_page(title,lang,body):
 ar=lang=='ar'
 css='''*{box-sizing:border-box}body{margin:0;background:#f2f7fa;color:#113047;font:17px/1.65 system-ui,Arial,sans-serif}main{max-width:950px;margin:24px auto;padding:28px;background:white;border-radius:18px}h1{font-size:clamp(1.8rem,4vw,2.8rem);color:#0b526c}h2{color:#0d6875}.tag{color:#0b807b;font-weight:850}.card{padding:18px 22px;border:1px solid #cddfe4;border-radius:12px;margin:16px 0;break-inside:avoid}button,.button{display:inline-block;background:#0c5a76;color:white;border:0;border-radius:8px;padding:10px 16px;font:700 1rem system-ui;text-decoration:none;cursor:pointer;margin:5px}fieldset{border:1px solid #ccdde4;border-radius:12px;margin:20px 0;padding:16px}label{display:block;margin:10px 0}input[type=text],textarea{width:100%;font:inherit;padding:10px;border:1px solid #a9c0ca;border-radius:8px}textarea{min-height:95px}.answer{border-top:1px dashed #aac;padding:8px;color:#0d6b64}@media(max-width:600px){main{margin:0;padding:20px;border-radius:0}}@media print{body{background:#fff}main{margin:0;padding:0}button,.button,.controls{display:none}.writing{min-height:80px;border-bottom:1px solid #666}}'''
 return txt(f'<!doctype html><html lang="{lang}" dir="{"rtl" if ar else "ltr"}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{H(title)}</title><style>{css}</style><main>{body}</main></html>',lang)
def question_set(track,chapter,grade,li,lang):
 def make(a,b):
  groups={
  'early':[
  (f'Which is greater: {a+10} or {a+5}?',f'{a+10}',[f'{a+10}',f'{a+5}',f'{a}']),
  (f'Find {a}+{b}.',f'{a+b}',[f'{a+b}',f'{a+b+1}',f'{a+b-1}']),
  (f'Find {a+9}−{b}.',f'{a+9-b}',[f'{a+9-b}',f'{a+9+b}',f'{a+8-b}']),
  (f'How many objects are in {b} groups of 3?',f'{3*b}',[f'{3*b}',f'{b+3}',f'{3*b+1}']),
  (f'A ribbon is {a} cm long and another is {b} cm long. What is their total length?',f'{a+b} cm',[f'{a+b} cm',f'{a-b} cm',f'{a+b+1} cm']),
  ('How many sides does a triangle have?','3',['3','4','5'])],
  'upper':[
  (f'Round {a*100+67} to the nearest hundred.',f'{(a+1)*100}',[f'{(a+1)*100}',f'{a*100}',f'{a*100+60}']),
  (f'Calculate {a} × {b}.',f'{a*b}',[f'{a*b}',f'{a+b}',f'{a*b+b}']),
  (f'Find 1/4 of {a*4}.',f'{a}',[f'{a}',f'{a*2}',f'{a*4}']),
  (f'Find 10% of {a*10}.',f'{a}',[f'{a}',f'{a*10}',f'{a+10}']),
  (f'Find the area of a {a} by {b} rectangle.',f'{a*b}',[f'{a*b}',f'{2*(a+b)}',f'{a+b}']),
  (f'Find the mean of {a-2}, {a}, {a+2}.',f'{a}',[f'{a}',f'{a+2}',f'{3*a}'])],
  'middle':[
  (f'Calculate −{a}+{b}.',f'{b-a}',[f'{b-a}',f'{a+b}',f'{a-b}']),
  (f'Solve x+{b}={a+b}.',f'{a}',[f'{a}',f'{a+b}',f'{b}']),
  (f'Find 25% of {a*4}.',f'{a}',[f'{a}',f'{a*2}',f'{a*4}']),
  (f'If y=2x+1, find y when x={b}.',f'{2*b+1}',[f'{2*b+1}',f'{2*b}',f'{b+1}']),
  ('A right triangle has legs 3 and 4. Find its hypotenuse.','5',['5','6','7']),
  ('For a fair die, what is P(even)?','1/2',['1/2','1/3','2/3'])],
  'secondary':[
  (f'Solve x²−{a+b}x+{a*b}=0.',f'{a} or {b}',[f'{a} or {b}',f'{a+b}',f'{a*b}']),
  (f'If f(x)=2x+1, find f({b}).',f'{2*b+1}',[f'{2*b+1}',f'{2*b}',f'{b+1}']),
  ('For a 3-4-5 right triangle, find sin of the angle opposite side 3.','3/5',['3/5','4/5','3/4']),
  (f'Find 2³ × 2².','32',['32','16','64']),
  (f'For aₙ=3n+1, find a{b}.',f'{3*b+1}',[f'{3*b+1}',f'{3*b}',f'{b+1}']),
  ('Two fair coin tosses: probability of two heads?','1/4',['1/4','1/2','3/4'])]}
  return groups[track][chapter-1]
 variants=[]
 specials={
  ('early',6):[('How many sides does a triangle have?','كم ضلعًا للمثلث؟','3',['3','4','5']),('How many sides does a rectangle have?','كم ضلعًا للمستطيل؟','4',['3','4','5']),('How many corners does a pentagon have?','كم رأسًا للشكل الخماسي؟','5',['3','4','5'])],
  ('middle',5):[('Find the hypotenuse for legs 3 and 4.','أوجد الوتر لضلعين قائمين 3 و4.','5',['5','6','7']),('Find the hypotenuse for legs 5 and 12.','أوجد الوتر لضلعين قائمين 5 و12.','13',['12','13','17']),('Find the hypotenuse for legs 8 and 15.','أوجد الوتر لضلعين قائمين 8 و15.','17',['16','17','19'])],
  ('middle',6):[('What is P(even) on a fair die?','ما احتمال العدد الزوجي على نرد منتظم؟','1/2',['1/2','1/3','1/6']),('What is P(greater than 4) on a fair die?','ما احتمال عدد أكبر من 4 على نرد منتظم؟','1/3',['1/2','1/3','1/6']),('What is P(rolling 1) on a fair die?','ما احتمال ظهور 1 على نرد منتظم؟','1/6',['1/2','1/3','1/6'])],
  ('secondary',3):[('In a 3-4-5 triangle, what is sin of the angle opposite 3?','في مثلث 3-4-5، ما جيب الزاوية المقابلة للضلع 3؟','3/5',['3/5','4/5','3/4']),('In a 3-4-5 triangle, what is cos of the angle opposite 3?','في مثلث 3-4-5، ما جيب تمام الزاوية المقابلة للضلع 3؟','4/5',['3/5','4/5','4/3']),('In a 3-4-5 triangle, what is tan of the angle opposite 3?','في مثلث 3-4-5، ما ظل الزاوية المقابلة للضلع 3؟','3/4',['3/5','4/5','3/4'])],
  ('secondary',6):[('Two tosses: P(two heads)?','رميتان: ما احتمال صورتين؟','1/4',['1/4','1/2','3/4']),('Two tosses: P(exactly one head)?','رميتان: ما احتمال صورة واحدة بالضبط؟','1/2',['1/4','1/2','3/4']),('Two tosses: P(at least one head)?','رميتان: ما احتمال ظهور صورة واحدة على الأقل؟','3/4',['1/4','1/2','3/4'])]}
 for shift in (0,1,2):
  stem,correct,opts=make(grade+li+3+shift*2,li+4+shift)
  if (track,chapter) in specials:
   en_prompt,ar_prompt,correct,opts=specials[track,chapter][(li+shift)%3]
   stem=en_prompt if lang=='en' else ar_prompt
  if track=='secondary' and chapter==4:
   power=2+(li+shift)%4;correct=str(2**(power+2));opts=[correct,str(2**(power+1)),str(2**(power+3))]
   stem=(f'Find 2^{power} × 2^2.' if lang=='en' else f'أوجد 2^{power} × 2^2.')
  if lang=='ar':
   translate={'Which is greater':'أي العددين أكبر','or':'أو','Find':'أوجد','Calculate':'احسب','How many objects are in':'كم عنصرًا في','groups of':'مجموعات بكل منها','A ribbon is':'طول شريط','cm long and another is':'سم وطول الآخر','cm long. What is their total length?':'سم. ما مجموع الطولين؟','How many sides does a triangle have?':'كم ضلعًا للمثلث؟','Round':'قرّب','to the nearest hundred.':'لأقرب مئة.','of':'من','the area of a':'مساحة مستطيل أبعاده','by':'في','rectangle.':'.','the mean of':'متوسط الأعداد','Solve':'حل','If':'إذا كان','find':'أوجد','when':'عندما','A right triangle has legs 3 and 4. Find its hypotenuse.':'مثلث قائم ضلعاه القائمان 3 و4. أوجد الوتر.','For a fair die, what is P(even)?':'عند رمي نرد منتظم، ما احتمال ظهور عدد زوجي؟','a 3-4-5 right triangle, find sin of the angle opposite side 3.':'مثلث قائم أضلاعه 3 و4 و5، أوجد جيب الزاوية المقابلة للضلع 3.','Two fair coin tosses: probability of two heads?':'عند رمي عملة مرتين، ما احتمال ظهور صورتين؟'}
   for en,ar in sorted(translate.items(),key=lambda x:-len(x[0])):stem=stem.replace(en,ar)
   stem=stem.replace('What is their total length?','ما مجموع الطولين؟').replace('For ','في ').replace(' of ',' من ').replace(' × ',' × ').replace('f(','د(').replace('x','س').replace('y','ص').replace('aₙ','حₙ')
   correct=correct.replace(' or ',' أو ')
   opts=[x.replace(' or ',' أو ') for x in opts]
  choices=opts[shift:]+opts[:shift]
  variants.append((stem,choices,choices.index(correct)))
 return variants,variants[0][1][variants[0][2]]

def presentation(stem,title,chapter,grade,lang,idea,example,practice,correct,questions=None):
 prs=Presentation();prs.slide_width=Inches(13.333);prs.slide_height=Inches(7.5)
 ar=lang=='ar'
 sections=([('رحلتنا في الرياضيات',title),('هدف التعلم',f'فسّر {title} واستخدم الفكرة في حل مسألة جديدة.'),('ابدأ بفكرة',f'ماذا تعرف مسبقًا عن {title}؟ قدّم مثالًا من حياتك.'),('الفكرة الأساسية',idea),('خطوات التفكير','حدّد المعطيات والمطلوب. اختر تمثيلًا مناسبًا. نفّذ خطوات الحل وتحقق من النتيجة.'),('مثال محلول',example),('لماذا تنجح الطريقة؟',f'اربط كل خطوة بالفكرة الأساسية في {title}، واختبر النتيجة في المسألة الأصلية.'),('تطبيق ثانٍ',practice),('تدريب موجّه',f'ابدأ بتحديد المعطيات في: {practice} ثم اكتب أول خطوة.'),('تدريب مستقل',f'حل المسألة كاملة: {practice} واكتب مبرر كل خطوة.'),('خطأ شائع','لا تعتمد على الناتج وحده. تحقق من الوحدة والمعطيات وأعد التعويض.'),('نشاط جماعي',f'أنشئ مثالًا جديدًا عن {title}، ثم ناقش الحل مع زميلك.'),('تحدٍّ إضافي',f'غيّر أحد أعداد المثال المحلول. توقّع كيف ستتغير النتيجة قبل الحساب.'),('تقييم ذاتي',f'اشرح الفكرة بكلماتك، ثم راجع الإجابة: {correct}.')] if ar else [('MATH IN ACTION',title),('Learning goal',f'Explain {title} and apply the idea to a new problem.'),('Start with a question',f'What do you already know about {title}? Give a real-world example.'),('Key idea',idea),('A method that works','Identify the known facts and the goal. Choose a model, calculate in steps, then check.'),('Worked example',example),('Why it works',f'Connect each step to the key idea in {title}. Test the result in the original problem.'),('Second application',practice),('Guided practice',f'For {practice} identify the given information and write your first step.'),('Independent practice',f'Solve {practice} and justify each step.'),('Common error','A plausible answer can still be wrong. Recheck the conditions, units and substitution.'),('Team activity',f'Make a new example of {title} and compare methods.'),('Extension challenge','Change one value in the worked model. Predict the effect before calculating.'),('Self-check',f'Explain the method and review this answer: {correct}.')])
 # Each practice prompt has its own answer slide, so the deck works without a teacher key.
 if questions:
  for n,(prompt,options,answer_index) in enumerate(questions,1):
   result=options[answer_index]
   sections.extend([(f'تحدٍّ {n} — جرّب بنفسك' if ar else f'Challenge {n} — try it',prompt),
                    (f'حل التحدّي {n}' if ar else f'Challenge {n} — solution',
                     (f'المعطيات: {prompt}\n1. مثّل المسألة بحسب فكرة الدرس.\n2. احسب أو قارن النتائج الممكنة.\n3. الإجابة: {result}\n4. تحقق بالتعويض في السؤال.' if ar else
                      f'Given: {prompt}\n1. Model the problem using the lesson idea.\n2. Calculate or compare the possible results.\n3. Answer: {result}\n4. Substitute the result back to check.'))])
 palette=[(RGBColor(10,43,66),RGBColor(255,200,103)),(RGBColor(243,249,249),RGBColor(0,137,147)),(RGBColor(253,245,232),RGBColor(231,105,74)),(RGBColor(239,247,253),RGBColor(82,98,192)),(RGBColor(16,94,100),RGBColor(255,213,119)),(RGBColor(248,240,249),RGBColor(156,77,170)),(RGBColor(240,250,245),RGBColor(14,153,119)),(RGBColor(10,43,66),RGBColor(255,200,103))]
 def textbox(slide,text,x,y,w,h,size,color,bold=False,align=None):
  box=slide.shapes.add_textbox(Inches(x),Inches(y),Inches(w),Inches(h));tf=box.text_frame;tf.word_wrap=True;tf.margin_left=Inches(.04);tf.margin_right=Inches(.04);p=tf.paragraphs[0];p.text=txt(text,lang);p.font.name='Arial';p.font.size=Pt(size);p.font.bold=bold;p.font.color.rgb=color
  if align is not None:p.alignment=align
 def stacked(slide,fractions,accent):
  from pptx.enum.text import PP_ALIGN
  count=min(len(fractions),5);gap=2.0;start_x=(13.333-count*gap)/2
  for j,(num,den) in enumerate(fractions[:count]):
   x=start_x+j*gap
   textbox(slide,num,x,4.15,1.5,.6,37,accent,True,PP_ALIGN.CENTER)
   line=slide.shapes.add_connector(MSO_CONNECTOR.STRAIGHT,Inches(x+.12),Inches(4.87),Inches(x+1.38),Inches(4.87));line.line.color.rgb=accent;line.line.width=Pt(3)
   textbox(slide,den,x,4.99,1.5,.6,37,accent,True,PP_ALIGN.CENTER)
 for i,(heading,body) in enumerate(sections):
  bg,accent=palette[i%len(palette)];dark=i%len(palette) in (0,4,7);ink=RGBColor(255,255,255) if dark else RGBColor(17,50,70);muted=RGBColor(224,245,242) if dark else RGBColor(62,89,105)
  slide=prs.slides.add_slide(prs.slide_layouts[6]);slide.background.fill.solid();slide.background.fill.fore_color.rgb=bg
  fractions=re.findall(r'(?<!\w)([0-9]+)/([0-9]+)(?!\w)',body)
  if fractions:body=re.sub(r'(?<!\w)[0-9]+/[0-9]+(?!\w)','الكسر الموضح أدناه' if ar else 'the fraction below',body)
  textbox(slide,grade+'   '+chapter,.8,.38,11.5,.55,15,accent,True)
  textbox(slide,heading,.8,1.32,11.75,1.0,42,ink,True)
  textbox(slide,body,.8,2.65,11.7,1.85 if fractions else 2.9,30 if i in (0,4,7) else 27,muted)
  if fractions:stacked(slide,fractions,accent)
  textbox(slide,('تعلّم • جرّب • فسّر' if ar else 'EXPLORE   •   TRY   •   EXPLAIN'),.8,6.88,10,.38,13,accent,True)
  textbox(slide,f'{i+1} / {len(sections)}',11.6,6.88,.9,.38,13,accent,True)
 prs.save(root/'presentations'/f'{stem}.pptx')

for curriculum in ('egyptian','saudi','british'):
 for lang in (('en',) if curriculum=='british' else ('ar','en')):
  for grade in range(1,13):
   track='early' if grade<=3 else 'upper' if grade<=6 else 'middle' if grade<=9 else 'secondary'
   grade_label=f'الصف {grade}' if lang=='ar' else f'Grade {grade}'
   for ci,unit in enumerate(tracks[track],1):
    chapter=split(unit[0],lang)
    entries=list(unit[1:])+(EXTRAS[track][ci-1] if curriculum=='egyptian' else [])
    for li,entry in enumerate(entries,1):
      title=split(entry,lang);stem=f'{curriculum}-{lang}-g{grade}-c{ci}-l{li}'
      idea,example,practice=topic_model(track,ci,lang)
      questions,answer=question_set(track,ci,grade,li,lang)
      pool=[]
      for offset in range(8):
       variants,_=question_set(track,ci,grade,li+offset,lang)
       pool.extend({'prompt':prompt,'options':options,'answer':correct} for prompt,options,correct in variants)
      pool=list({q['prompt']:q for q in pool}.values())
      explanation(stem,title,grade_label,chapter,lang,idea,example,practice,answer,pool[1] if len(pool)>1 else None)
      generator(stem,title,grade_label,chapter,lang,pool)
      ar=lang=='ar';qword='سؤال' if ar else 'Question'
      presentation(stem,title,chapter,grade_label,lang,idea,example,practice,answer,questions)
      worksheet_body=f'<span class="tag">{H(grade_label)} / {H(chapter)}</span><h1>{H(title)} — {"ورقة تدريبات" if ar else "Practice worksheet"}</h1><p>{H(idea)}</p>'
      for n in range(1,7):
       prompt=questions[(n-1)%3][0]
       worksheet_body+=f'<div class="card"><b>{qword} {n}: {H(prompt)}</b><p>{"اشرح خطواتك وارسم نموذجًا إن أمكن." if ar else "Show your reasoning; draw a model if helpful."}</p><div class="writing"></div></div>'
      answer_keys[stem]={'title':title,'grade':grade_label,'chapter':chapter,'language':lang,'items':[{'question':questions[(n-1)%3][0],'answer':questions[(n-1)%3][1][questions[(n-1)%3][2]]} for n in range(1,7)]}
      worksheet_body+=f'<div class="controls"><a class="button" href="/answer-key/{stem}.html">{"ملف إجابات الورقة" if ar else "Worksheet answer file"}</a><button onclick="print()">{"طباعة / حفظ PDF" if ar else "Print / save PDF"}</button></div>'
      (root/'worksheets'/f'{stem}.html').write_text(html_page(title,lang,worksheet_body))
      fields=''
      for qi,(prompt,options,correct) in enumerate(questions):
       opts=''.join(f'<label><input type="radio" name="q{qi}" value="{j}" required> {H(v)}</label>' for j,v in enumerate(options))
       fields+=f'<fieldset><legend>{qi+1}. {H(prompt)}</legend>{opts}</fieldset>'
      answers=json.dumps([q[2] for q in questions]);exam_title=(f'اختبار {title}' if ar else f'{title} test')
      form=f'<span class="tag">{H(grade_label)} / {H(chapter)}</span><h1>{H(exam_title)}</h1><p>{"أجب ثم اضغط تصحيح الاختبار." if ar else "Answer all questions, then check your score."}</p><form id="quiz">{fields}<button>{"تصحيح الاختبار" if ar else "Check answers"}</button></form><p id="score" role="status"></p><div class="controls"><a class="button" href="/exams/{stem}-print.html" download="{stem}-test.html">{"تنزيل ملف الاختبار" if ar else "Download test file"}</a><button onclick="print()">{"طباعة / حفظ PDF" if ar else "Print / save PDF"}</button></div>'
      js=f'<script>const a={answers};document.getElementById("quiz").onsubmit=e=>{{e.preventDefault();let d=new FormData(e.target),score=a.reduce((n,x,i)=>n+(Number(d.get("q"+i))===x?1:0),0);document.getElementById("score").textContent={json.dumps("الدرجة: " if ar else "Score: ",ensure_ascii=False)}+score+" / "+a.length;}}</script>'
      (root/'exams'/f'{stem}.html').write_text(html_page(exam_title,lang,form+js))
      printable=f'<span class="tag">{H(grade_label)} / {H(chapter)}</span><h1>{H(exam_title)}</h1><label>{"اسم الطالب" if ar else "Student name"}<input type="text"></label>'
      for qi,(prompt,options,_) in enumerate(questions):printable+=f'<div class="card"><b>{qi+1}. {H(prompt)}</b><p>{" / ".join(H(x) for x in options)}</p><div class="writing"></div></div>'
      printable+=f'<div class="controls"><button onclick="print()">{"طباعة / حفظ PDF" if ar else "Print / save PDF"}</button></div>'
      (root/'exams'/f'{stem}-print.html').write_text(html_page(exam_title,lang,printable))
      activity=f'<span class="tag">{H(grade_label)} / {H(chapter)}</span><h1>{H(title)} — {"نشاط" if ar else "Activity"}</h1><div class="card"><h2>{"استكشف" if ar else "Explore"}</h2><p>{H(idea)}</p></div><div class="card"><h2>{"تعاون" if ar else "Collaborate"}</h2><p>{("ابتكر مثالًا على " if ar else "Create a real-life example of ")+H(title)+(" وتبادل طريقة حله مع زميلك." if ar else " and compare methods with a partner.")}</p></div><div class="card"><h2>{"فكّر نقديًا" if ar else "Think critically"}</h2><p>{"متى لا تصلح طريقتك؟ قدّم مثالًا مضادًا أو اشرح حدودها." if ar else "When would your method fail? Give a counterexample or explain its limits."}</p></div><button onclick="print()">{"طباعة / حفظ PDF" if ar else "Print / save PDF"}</button>'
      (root/'activities'/f'{stem}.html').write_text(html_page(title,lang,activity))
      game_data=json.dumps([{'prompt':q[0],'options':q[1],'answer':q[2]} for q in questions],ensure_ascii=False)
      game_labels=json.dumps({'arcade':'سباق الإجابات' if ar else 'Answer arcade','pairs':'مطابقة التحديات' if ar else 'Match the challenge','play':'ابدأ اللعب' if ar else 'Play','again':'العب مجددًا' if ar else 'Play again','score':'النقاط' if ar else 'Score','correct':'إجابة صحيحة!' if ar else 'Great answer!','retry':'حاول مجددًا' if ar else 'Try again','done':'أحسنت، أنهيت الجولة!' if ar else 'Round complete!','match':'ابحث عن السؤال وإجابته' if ar else 'Match each problem with its answer'},ensure_ascii=False)
      game='''<!doctype html><html lang="__LANG__" dir="__DIR__"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>__TITLE__</title><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;background:radial-gradient(circle at 80% 10%,#185970,#091d3d 62%);color:white;font:17px/1.5 system-ui,Arial,sans-serif}main{max-width:930px;margin:auto;padding:30px 20px 80px}h1{font-size:clamp(2rem,5vw,3.4rem);line-height:1.1}.tabs{display:flex;gap:10px;flex-wrap:wrap}.tabs button,.choice,.tile,.restart{border:2px solid #64bbb9;border-radius:16px;background:#123f5b;color:white;padding:16px;font:700 1.1rem system-ui;cursor:pointer}.tabs button.active{background:#f4bb64;color:#0d3048;border-color:#f4bb64}.arena{margin-top:18px;border:1px solid #7ed6cc88;border-radius:25px;padding:28px;background:#103452;min-height:360px;box-shadow:0 23px 65px #0005}.hud{display:flex;justify-content:space-between;color:#ffd08c;font-weight:900}.track{height:12px;background:#ffffff24;border-radius:20px;margin:16px 0 32px;overflow:hidden}.track span{display:block;height:100%;width:0;background:linear-gradient(90deg,#5bdfc4,#f8c16c);transition:width .4s}.prompt{font-size:clamp(1.35rem,3vw,2rem);font-weight:800;min-height:86px}.choices{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.choice{min-height:100px;font-size:1.5rem;animation:floatin .5s both}.choice:hover,.tile:hover{transform:translateY(-5px);background:#166e82}.choice.good{background:#15976c}.choice.bad{background:#a94859}.feedback{min-height:35px;font-weight:800;margin-top:20px}.tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.tile{min-height:95px;font-size:1rem}.tile.selected{border-color:#ffd076;background:#77613b}.tile.matched{background:#11755d;opacity:.65}.restart{margin-top:20px;background:#f4bb64;color:#123047;border-color:#f4bb64}@keyframes floatin{from{opacity:0;transform:translateY(25px)}to{opacity:1;transform:translateY(0)}}@media(max-width:650px){.choices,.tiles{grid-template-columns:repeat(2,1fr)}.arena{padding:20px}}@media(prefers-reduced-motion:reduce){.choice{animation:none}}</style><main><small>__GRADE__ / __CHAPTER__</small><h1>__TITLE__</h1><div class="tabs"><button id="arcadeTab" class="active"></button><button id="pairsTab"></button></div><div class="arena"><div class="hud"><span id="mode"></span><span id="score"></span></div><div class="track"><span id="progress"></span></div><div class="prompt" id="prompt"></div><div id="board"></div><p class="feedback" id="feedback" role="status"></p><button class="restart" id="restart"></button></div></main><script>const data=__DATA__,L=__LABELS__;let mode='arcade',index=0,points=0,selected=null,matches=0,locked=false;const $=id=>document.getElementById(id);function shuffle(a){return [...a].sort(()=>Math.random()-.5)}function render(){let pairs=mode==='pairs';$('arcadeTab').textContent=L.arcade;$('pairsTab').textContent=L.pairs;$('arcadeTab').classList.toggle('active',!pairs);$('pairsTab').classList.toggle('active',pairs);$('mode').textContent=pairs?L.match:L.arcade;$('score').textContent=L.score+': '+points;$('progress').style.width=(pairs?matches:index)/data.length*100+'%';$('restart').textContent=L.again;$('feedback').textContent='';$('board').replaceChildren();if(pairs){$('prompt').textContent=L.match;let cards=shuffle(data.flatMap((q,i)=>[{pair:i,text:q.prompt},{pair:i,text:q.options[q.answer]}]));let grid=document.createElement('div');grid.className='tiles';cards.forEach(c=>{let b=document.createElement('button');b.className='tile';b.textContent=c.text;b.onclick=()=>{if(b.classList.contains('matched')||b===selected||locked)return;if(!selected){selected=b;b.classList.add('selected');return}let first=selected;selected=null;first.classList.remove('selected');if(Number(first.dataset.pair)===c.pair){first.classList.add('matched');b.classList.add('matched');matches++;points+=10;$('feedback').textContent=L.correct;$('score').textContent=L.score+': '+points;$('progress').style.width=matches/data.length*100+'%';if(matches===data.length)$('feedback').textContent=L.done}else{$('feedback').textContent=L.retry;locked=true;setTimeout(()=>locked=false,500)}};b.dataset.pair=c.pair;grid.append(b)});$('board').append(grid);return}if(index>=data.length){$('prompt').textContent=L.done;return}let q=data[index];$('prompt').textContent=q.prompt;let grid=document.createElement('div');grid.className='choices';q.options.forEach((x,j)=>{let b=document.createElement('button');b.className='choice';b.textContent=x;b.onclick=()=>{if(locked)return;if(j===q.answer){locked=true;b.classList.add('good');points+=10;$('feedback').textContent=L.correct;setTimeout(()=>{index++;locked=false;render()},700)}else{b.classList.add('bad');points=Math.max(0,points-2);$('feedback').textContent=L.retry;$('score').textContent=L.score+': '+points;setTimeout(()=>b.classList.remove('bad'),500)}};grid.append(b)});$('board').append(grid)}$('arcadeTab').onclick=()=>{mode='arcade';index=0;points=0;selected=null;locked=false;render()};$('pairsTab').onclick=()=>{mode='pairs';matches=0;points=0;selected=null;locked=false;render()};$('restart').onclick=()=>{index=matches=points=0;selected=null;locked=false;render()};render();</script></html>'''
      game=game.replace('__LANG__',lang).replace('__DIR__','rtl' if ar else 'ltr').replace('__TITLE__',H(title)).replace('__GRADE__',H(grade_label)).replace('__CHAPTER__',H(chapter)).replace('__DATA__',game_data).replace('__LABELS__',game_labels)
      (root/'lesson-games'/f'{stem}.html').write_text(txt(game,lang))
      detail=root/'books'/f'{stem}.html';content=detail.read_text()
      presentation_link=f'/presentations/{stem}.pptx';links=[(f'/explanations/{stem}.html','شرح مفصل' if ar else 'Full explanation'),(presentation_link,'عرض PowerPoint' if ar else 'PowerPoint slides'),(f'/worksheets/{stem}.html','ملف التدريبات' if ar else 'Practice worksheet'),(f'/answer-key/{stem}.html','إجابات ورقة التدريبات' if ar else 'Worksheet answers'),(f'/exams/{stem}.html','اختبار إلكتروني' if ar else 'Online test'),(f'/exams/{stem}-print.html','اختبار للتحميل' if ar else 'Downloadable test'),(f'/generators/{stem}.html','مولّد اختبارات' if ar else 'Quiz generator'),(f'/activities/{stem}.html','نشاط الدرس' if ar else 'Lesson activity'),(f'/lesson-games/{stem}.html','ألعاب الدرس' if ar else 'Lesson games')]
      panel='<section class="content"><h2>'+('ملفات الدرس' if ar else 'Lesson resources')+'</h2><div class="bar">'+''.join(f'<a href="{url}"'+(' download' if url.endswith('.pptx') or url.endswith('-print.html') else '')+f'>{H(label)}</a>' for url,label in links)+'</div></section>'
      marker=f'<div class="bar"><a href="/books/{curriculum}-'
      assert marker in content,stem
      content=content.replace(marker,panel+marker,1)
      detail.write_text(txt(content,lang))
(root/'answer-keys.json').write_text(json.dumps(answer_keys,ensure_ascii=False,separators=(',',':')))
print('Study resources: 1512 PowerPoint decks with matched worksheets, tests and activities')
