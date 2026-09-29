"""Add the same colorful lesson resources to existing American and university lessons."""
from pathlib import Path
import html,json,re
from build_egyptian_resources import presentation,html_page,txt
from lesson_extras import explanation,generator
root=Path(__file__).parent
for folder in ('presentations','worksheets','exams','activities','lesson-games'):(root/folder).mkdir(exist_ok=True)
def strip(value):return html.unescape(re.sub(r'<[^>]+>','',value)).strip()
def extract(path):
 s=path.read_text();m=re.search(r'<h1>(.*?)</h1>',s,re.S);title=strip(m.group(1)) if m else path.stem
 sections=[]
 for m in re.finditer(r'<section[^>]*>\s*<h2>(.*?)</h2>\s*<p>(.*?)</p>',s,re.S):sections.append((strip(m.group(1)).lower(),strip(m.group(2))))
 def get(keys,fallback):
  return next((p for h,p in sections if any(k in h for k in keys)),fallback)
 idea=get(['explanation','explain the idea','concept','key idea'],'Use the named method and verify each step.')
 example=get(['worked','model'],'Write the known information, apply a suitable rule and check the result.')
 practice=get(['practice','try it'],'Create and solve a related problem.')
 answer_match=re.search(r'<summary>Show (?:model answer|solution)</summary>\s*<p>(.*?)</p>',s,re.S)
 answer=strip(answer_match.group(1)) if answer_match else example
 return title,idea,example,practice,answer

def supporting(stem,title,grade,chapter,lang,idea,example,practice,answer):
 ar=lang=='ar'
 prompts=[practice,f'Explain the main idea of {title}.' if not ar else f'اشرح الفكرة الأساسية في {title}.',f'Create a second example of {title} and check the result.' if not ar else f'أنشئ مثالًا ثانيًا على {title} وتحقق من النتيجة.']
 choices=[answer,example,'Review the given conditions.' if not ar else 'راجع معطيات المسألة.']
 questions=[(prompts[0],[choices[0],choices[1],choices[2]],0),(prompts[1],[idea,practice,example],0),(prompts[2],[example,practice,idea],0)]
 presentation(stem,title,chapter,grade,lang,idea,example,practice,answer,questions)
 pool=[{'prompt':q,'options':opts,'answer':right} for q,opts,right in questions]
 pool.extend([
  {'prompt':f'Which statement is the key idea for {title}?' if not ar else f'ما الفكرة الأساسية في {title}؟','options':[idea,practice,example],'answer':0},
  {'prompt':f'Which line is a worked model for {title}?' if not ar else f'أي عبارة تمثل مثالًا محلولًا على {title}؟','options':[example,practice,idea],'answer':0},
  {'prompt':f'Which task should you try independently in {title}?' if not ar else f'أي مسألة تتدرب عليها بنفسك في {title}؟','options':[practice,example,idea],'answer':0}])
 explanation(stem,title,grade,chapter,lang,idea,example,practice,answer,{'prompt':prompts[0]})
 generator(stem,title,grade,chapter,lang,pool)
 # If answer and example coincide, the prompt is treated as a guided choice, not a graded publisher test.
 worksheet=f'<h1>{html.escape(title)} · {"ورقة عمل" if ar else "Practice worksheet"}</h1><p>{html.escape(idea)}</p>'
 for i,p in enumerate(prompts,1):worksheet+=f'<div class="card"><h2>{i}. {html.escape(p)}</h2><div class="writing"></div></div>'
 worksheet+=f'<a class="button" href="/answer-key/{stem}.html">{"ملف إجابات الورقة" if ar else "Worksheet answer file"}</a><button onclick="print()">{"طباعة / حفظ PDF" if ar else "Print / save PDF"}</button>'
 (root/'worksheets'/f'{stem}.html').write_text(html_page(title,lang,worksheet))
 fields=''
 for i,(q,opts,_) in enumerate(questions):fields+=f'<fieldset><legend>{i+1}. {html.escape(q)}</legend>'+''.join(f'<label><input type="radio" name="q{i}" value="{j}" required> {html.escape(o)}</label>' for j,o in enumerate(opts))+'</fieldset>'
 form=f'<h1>{html.escape(title)} · {"اختبار إلكتروني" if ar else "Online check"}</h1><p>{"تدريب أصلي للمراجعة الذاتية." if ar else "Original self-check practice."}</p><form id="quiz">{fields}<button>{"تصحيح" if ar else "Check"}</button></form><p id="score" role="status"></p><a class="button" href="/exams/{stem}-print.html" download="{stem}-test.html">{"تنزيل ملف الاختبار" if ar else "Download test file"}</a><script>document.getElementById("quiz").onsubmit=e=>{{e.preventDefault();const d=new FormData(e.target);document.getElementById("score").textContent={json.dumps("الدرجة: " if ar else "Score: ",ensure_ascii=False)}+[0,1,2].reduce((n,i)=>n+(d.get("q"+i)==="0"?1:0),0)+" / 3"}}</script>'
 (root/'exams'/f'{stem}.html').write_text(html_page(title,lang,form))
 paper=f'<h1>{html.escape(title)} · {"اختبار للطباعة" if ar else "Printable test"}</h1><label>{"اسم الطالب" if ar else "Student name"}<input type="text"></label>'
 for i,p in enumerate(prompts,1):paper+=f'<div class="card"><h2>{i}. {html.escape(p)}</h2><div class="writing"></div></div>'
 paper+='<button onclick="print()">Print / save PDF</button>' if not ar else '<button onclick="print()">طباعة / حفظ PDF</button>'
 (root/'exams'/f'{stem}-print.html').write_text(html_page(title,lang,paper))
 activity=f'<h1>{html.escape(title)} · {"نشاط" if ar else "Activity"}</h1><div class="card"><h2>{"استكشف" if ar else "Explore"}</h2><p>{html.escape(idea)}</p></div><div class="card"><h2>{"ناقش" if ar else "Discuss"}</h2><p>{"قارن طريقتين للحل وفسر سبب اتفاق نتيجتيهما." if ar else "Compare two methods and explain why they agree."}</p></div><div class="card"><h2>{"تحقق" if ar else "Check"}</h2><p>{html.escape(practice)}</p></div><button onclick="print()">{"طباعة / حفظ PDF" if ar else "Print / save PDF"}</button>'
 (root/'activities'/f'{stem}.html').write_text(html_page(title,lang,activity))
 template=(root/'lesson-games'/('egyptian-ar-g4-c1-l1.html' if ar else 'british-en-g4-c1-l1.html')).read_text()
 game_data=json.dumps([{'prompt':q,'options':opts,'answer':correct} for q,opts,correct in questions],ensure_ascii=False)
 template=re.sub(r'const data=.*?,L=',lambda m:'const data='+game_data+',L=',template,count=1,flags=re.S)
 template=re.sub(r'<small>.*?</small><h1>.*?</h1>',f'<small>{html.escape(grade)} / {html.escape(chapter)}</small><h1>{html.escape(title)}</h1>',template,count=1,flags=re.S)
 (root/'lesson-games'/f'{stem}.html').write_text(txt(template,lang))
 answer_keys[stem]={'title':title,'grade':grade,'chapter':chapter,'language':lang,'items':[{'question':prompts[0],'answer':answer},{'question':prompts[1],'answer':idea},{'question':prompts[2],'answer':example}]}
 return [(f'/explanations/{stem}.html','Full explanation' if not ar else 'شرح مفصل'),(f'/presentations/{stem}.pptx','PowerPoint' if not ar else 'عرض PowerPoint'),(f'/worksheets/{stem}.html','Worksheet' if not ar else 'ورقة تدريبات'),(f'/answer-key/{stem}.html','Worksheet answers' if not ar else 'إجابات الورقة'),(f'/exams/{stem}.html','Online test' if not ar else 'اختبار إلكتروني'),(f'/exams/{stem}-print.html','Download test' if not ar else 'تنزيل الاختبار'),(f'/generators/{stem}.html','Quiz generator' if not ar else 'مولّد اختبارات'),(f'/activities/{stem}.html','Activity' if not ar else 'نشاط'),(f'/lesson-games/{stem}.html','Games' if not ar else 'ألعاب')]

def add_links(path,links,lang):
 s=path.read_text();anchor='<div class="actions">'
 s=re.sub(r'<section class="content" style="border:1px solid #b6d8df;.*?</section>','',s,count=1,flags=re.S)
 if anchor not in s:anchor='<main>'
 panel='<section class="content" style="border:1px solid #b6d8df;background:#e9f8f8;border-radius:18px;padding:20px;margin:20px 0"><h2>'+('ملفات الدرس' if lang=='ar' else 'Lesson resources')+'</h2><div style="display:flex;flex-wrap:wrap;gap:9px">'+''.join(f'<a href="{u}"'+(' download' if u.endswith('.pptx') or u.endswith('-print.html') else '')+f' style="background:#145b76;color:white;padding:10px 13px;border-radius:8px;text-decoration:none;font-weight:800">{html.escape(label)}</a>' for u,label in links)+'</div></section>'
 assert anchor in s,path
 # Put it before the last set of navigation actions where possible.
 pos=s.rfind(anchor) if anchor!='<main>' else s.index(anchor)+len(anchor)
 s=s[:pos]+panel+s[pos:]
 path.write_text(s)

answer_keys=json.loads((root/'answer-keys.json').read_text())
files=list((root/'books').glob('savvas-*-c*-item-*.html'))+list((root/'books').glob('saxon-calculus-lesson-*.html'))+list((root/'american-lessons').glob('g*.html'))
files=[p for p in files if not p.stem.endswith('-slides')]
for p in files:
 title,idea,example,practice,answer=extract(p)
 stem=p.stem;grade='American curriculum';chapter=p.parent.name
 links=supporting(stem,title,grade,chapter,'en',idea,example,practice,answer)
 add_links(p,links,'en')
resources=json.loads((root/'seed.json').read_text())
for r in resources:
 if r['curriculum']!='university' or r['kind']!='lesson':continue
 lang=r['language'];stem=r['id'];title=r['title'];idea=r['body'];example=r['body'].split('.')[0]+'.';practice=r['questions'][0]['prompt'];answer=r['questions'][0]['options'][r['questions'][0]['answer']]
 links=supporting(stem,title,r['grade'],r['topic'],lang,idea,example,practice,answer)
 r['presentation_url']=f'/presentations/{stem}.pptx'
 r['game_url']=f'/lesson-games/{stem}.html'
 r['explanation_url']=links[0][0]
 r['generator_url']=links[5][0]
(root/'seed.json').write_text(json.dumps(resources,ensure_ascii=False,separators=(',',':')))
digits=str.maketrans('٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹','01234567890123456789')
for key,value in answer_keys.items():
 if value['language']=='ar':
  for field in ('title','grade','chapter'):value[field]=value[field].translate(digits)
  for item in value['items']:
   item['question']=item['question'].translate(digits)
   item['answer']=item['answer'].translate(digits)
(root/'answer-keys.json').write_text(json.dumps(answer_keys,ensure_ascii=False,separators=(',',':')))
print('Additional American lesson decks and games:',len(files),'university lessons:',sum(x['curriculum']=='university' and x['kind']=='lesson' for x in resources))
