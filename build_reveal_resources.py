"""Original companion resources for the publisher-verified Reveal Math 6–8 index.

The publisher supplies the titles and module numbering; all educational examples
and slides here are original and not copied from the books.
"""
from pathlib import Path
from pptx import Presentation
from pptx.util import Inches,Pt
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_CONNECTOR
from pptx.enum.text import PP_ALIGN
import json,re
root=Path(__file__).parent
for stale in (root/'presentations').glob('reveal-*.pptx'):stale.unlink()
entries=json.loads((root/'reveal-math-6-8-toc.json').read_text())['courses']

def model(title,course,module,number):
 t=title.lower();n=4+(number%6);b=2+(number%4)
 def item(question,steps,answer,wrong1,wrong2):return {'question':question,'steps':steps,'answer':str(answer),'options':[str(answer),str(wrong1),str(wrong2)]}
 if 'percent' in t or any(w in t for w in ('tax','tips','markup','discount','interest','commission')):
  p=10*b;whole=10*n;result=whole*p//100
  idea='A percent means parts per hundred. Convert the percent to a fraction of 100, multiply by the whole, and check the size of the result.'
  example=f'Find {p}% of {whole}: {p}/100 × {whole} = {result}. Check: {result} is {p} parts in every 100 of {whole}.'
  q=item(f'Find {p}% of {whole}.',f'{p}/100 × {whole} = {result}; compare with the whole to check.',result,result+10,max(0,result-10))
 elif 'ratio' in t or 'rate' in t or 'proportion' in t or 'variation' in t:
  total=n*b
  idea='A ratio compares two quantities in the same order. A unit rate divides by the number of units; equivalent ratios multiply both parts by the same factor.'
  example=f'{n} items cost {total} dollars. Unit rate = {total} ÷ {n} = {b} dollars per item. {2*n} items cost {2*total} dollars at that rate.'
  q=item(f'{n} items cost {total} dollars. What is the cost of one item?',f'Divide total by number of items: {total} ÷ {n} = {b}. Multiply {b} × {n} to check.',b,b+1,b+2)
 elif 'integer' in t or 'rational number' in t or 'absolute value' in t or 'opposites' in t:
  ans=n-b
  idea='Use a number line and the sign rules to reason about integers. Opposites have the same distance from zero; absolute value is nonnegative distance.'
  example=f'{n} + (−{b}) = {ans}. Starting at {n}, move {b} units left. Check by reversing: {ans} + {b} = {n}.'
  q=item(f'Calculate {n} + (−{b}).',f'Start at {n} and move {b} left: {n} − {b} = {ans}.',ans,n+b,n)
 elif 'fraction' in t or 'decimal' in t:
  ans=n
  idea='Equivalent fractions represent the same amount. To find a fractional part, divide by the denominator before multiplying by the numerator.'
  example=f'1/4 of {4*n} = {4*n} ÷ 4 = {n}. Check: four equal groups of {n} make {4*n}.'
  q=item(f'Find 1/4 of {4*n}.',f'Divide {4*n} into 4 equal parts: {4*n} ÷ 4 = {n}.',ans,2*n,4*n)
 elif any(w in t for w in ('equation','inequalit','substitution','solutions','systems')):
  ans=n
  idea='Use equivalent operations on both sides of an equation. For inequalities, reversing the sign of a factor reverses the inequality direction. Check by substitution.'
  example=f'x + {b} = {n+b}. Subtract {b} on both sides: x = {n}. Check: {n} + {b} = {n+b}.'
  q=item(f'Solve x + {b} = {n+b}.',f'Subtract {b} from both sides: x = {n}. Substitute to check.',ans,n+b,b)
 elif any(w in t for w in ('power','exponent','scientific notation','monomial','root')):
  ans=2**(b+2)
  idea='A power is repeated multiplication. When multiplying powers with the same base, add their exponents; estimate to check reasonableness.'
  example=f'2^{b} × 2^2 = 2^{b+2} = {ans}. The base stays 2 because factors share the same base.'
  q=item(f'Calculate 2^{b} × 2^2.',f'Add the exponents {b} + 2 = {b+2}; then evaluate 2^{b+2} = {ans}.',ans,2**(b+1),2**(b+3))
 elif any(w in t for w in ('area','volume','surface','perimeter','circumference','polygon','triangle','angle','pythagorean','distance','figure','solid')):
  ans=n*b
  idea='Represent the figure with a labeled diagram. Use the formula that matches the measurement requested and include the correct unit.'
  example=f'A rectangle {n} cm by {b} cm has area {n} × {b} = {ans} cm². Check by counting {b} rows of {n} unit squares.'
  q=item(f'What is the area of a {n} cm by {b} cm rectangle?',f'Area = length × width = {n} × {b} = {ans} cm².',f'{ans} cm²',f'{2*(n+b)} cm²',f'{n+b} cm²')
 elif any(w in t for w in ('probability','likelihood','chance','sample','statistics','mean','median','histogram','plot','population','outlier','frequency','deviation')):
  ans=n
  idea='Describe the data source, choose a suitable display or statistic, and check whether your interpretation fits the question. Probability is favorable outcomes divided by all equally likely outcomes.'
  example=f'The mean of {n-2}, {n}, {n+2} is ({n-2} + {n} + {n+2}) ÷ 3 = {n}. Check that the mean lies between the smallest and largest values.'
  q=item(f'Find the mean of {n-2}, {n}, and {n+2}.',f'Add all three values and divide by 3: {3*n} ÷ 3 = {n}.',ans,n+2,3*n)
 elif any(w in t for w in ('function','slope','graph','coordinate','linear','table','relationship','transformation','reflection','rotation','translation','dilation')):
  ans=2*n+1
  idea='Connect an input-output rule, a table, and a graph. State which value changes and use a plotted point or substitution to check.'
  example=f'For y = 2x + 1, when x = {n}, y = 2({n}) + 1 = {ans}. The point ({n}, {ans}) lies on the line.'
  q=item(f'If y = 2x + 1, find y when x = {n}.',f'Substitute x = {n}: y = 2 × {n} + 1 = {ans}.',ans,2*n,n+1)
 else:
  ans=n*b
  idea='Read the mathematical quantities, represent the relationship with a diagram or expression, calculate, and verify the result in its original context.'
  example=f'{n} equal groups of {b} contain {n} × {b} = {ans} objects. Check with repeated addition.'
  q=item(f'How many objects are in {n} groups of {b}?',f'Multiply groups by objects per group: {n} × {b} = {ans}.',ans,n+b,ans+b)
 # The course index is exact; the supporting model is an original concept starter.
 q2=dict(q);q2['question']='Explain why your answer to the worked problem is reasonable.';q2['steps']='Use the inverse operation or estimate, and compare with the quantities in the question.';q2['answer']='It matches the check shown in the worked example.';q2['options']=[q2['answer'],'No check is needed.','Choose an answer without calculating.']
 q3={'question':f'Which strategy best fits {title}?','steps':'Identify the given quantities, choose a model, calculate, then check.','answer':'Model, calculate, and verify.','options':['Model, calculate, and verify.','Guess from the title only.','Ignore the units and conditions.']}
 return idea,example,[q,q2,q3]

def slide(prs,title,body,index,total,course,module):
 s=prs.slides.add_slide(prs.slide_layouts[6]);dark=index%4==0;bg=RGBColor(10,44,65) if dark else [RGBColor(244,250,248),RGBColor(251,246,234),RGBColor(242,244,253)][index%3];s.background.fill.solid();s.background.fill.fore_color.rgb=bg;ink=RGBColor(255,255,255) if dark else RGBColor(19,54,73);accent=RGBColor(246,191,104) if dark else RGBColor(18,135,135)
 def box(txt,x,y,w,h,size,color,bold=False):
  shape=s.shapes.add_textbox(Inches(x),Inches(y),Inches(w),Inches(h));tf=shape.text_frame;tf.word_wrap=True;p=tf.paragraphs[0];p.text=txt;p.font.name='Arial';p.font.size=Pt(size);p.font.bold=bold;p.font.color.rgb=color
 box(f'REVEAL MATH 6–8  •  COURSE {course}  /  MODULE {module}',.75,.4,11,.5,15,accent,True)
 box(title,.75,1.35,11.9,1.05,38,ink,True)
 fractions=re.findall(r'(?<!\w)(\d+)/(\d+)(?!\w)',body)
 if fractions:body=re.sub(r'(?<!\w)\d+/\d+(?!\w)','the fraction displayed below',body)
 box(body,.78,2.7,11.8,2 if fractions else 3.3,26,ink)
 for j,(n,d) in enumerate(fractions[:4]):
  x=1.2+j*2.2;box(n,x,5.0,1.5,.45,29,accent,True);line=s.shapes.add_connector(MSO_CONNECTOR.STRAIGHT,Inches(x),Inches(5.53),Inches(x+1.05),Inches(5.53));line.line.color.rgb=accent;line.line.width=Pt(3);box(d,x,5.65,1.5,.45,29,accent,True)
 box(f'LEARN  •  REASON  •  CHECK                                     {index+1} / {total}',.78,6.94,12,.35,13,accent,True)

all_data={};decks=[]
course=module=0;module_title='';number=0
for e in entries:
 if 'lesson' not in e:course=e['course'];module=e['module'];module_title=e['title'];continue
 number+=1;slug=f'c{course}-m{module}-l{e["lesson"].replace("-","-")}'
 idea,worked,questions=model(e['title'],course,module,number)
 data={'slug':slug,'title':e['title'],'course':course,'module':module,'moduleTitle':module_title,'number':e['lesson'],'idea':idea,'worked':worked,'questions':questions,'publisher':'McGraw Hill','source':'https://www.mheducation.com/unitas/school/explore/sites/reveal-math/toc-brochure-6-8.pdf'}
 all_data[slug]=data
 prs=Presentation();prs.slide_width=Inches(13.333);prs.slide_height=Inches(7.5)
 sections=[('Learning journey',e['title']),('Learning goal',f'Explain {e["title"]} and apply the idea in a new setting.'),('Explore',f'What do you already know about {e["title"]}? Draw a quick model.'),('Key idea',idea),('Worked example',worked),('Why the method works',f'Identify the known quantities and check each step in the worked example.'),('Guided question',questions[0]['question']),('Guided solution',questions[0]['steps']+' Answer: '+questions[0]['answer']),('Reasoning check',questions[1]['question']),('Reasoning response',questions[1]['steps']),('Independent challenge',questions[2]['question']),('Challenge solution',questions[2]['answer']+' '+questions[2]['steps']),('Common error','Do not accept a number alone; check the conditions and units.'),('Classroom activity',f'Create a diagram or table for {e["title"]}, then explain it to a partner.'),('Exit ticket',f'Explain one strategy and one check that works for {e["title"]}.')]
 for i,(head,body) in enumerate(sections):slide(prs,head,body,i,len(sections),course,module)
 temp=root/'presentations'/(f'reveal-{slug}.pptx');prs.save(temp);decks.append((slug,temp))
# One binary asset stores all independently downloadable PPTX files, keeping Pages under its file-count limit.
blob=root/'reveal-decks.bin';offset=0
with blob.open('wb') as out:
 for slug,path in decks:
  payload=path.read_bytes();all_data[slug]['deck']=[offset,len(payload)];out.write(payload);offset+=len(payload);path.unlink()
(root/'reveal-lessons.json').write_text(json.dumps(all_data,ensure_ascii=False,separators=(',',':')))
for stale in (root/'presentations').glob('reveal-*.pptx'):stale.unlink()
print('Reveal lesson resources:',len(all_data),'deck archive bytes:',offset)
