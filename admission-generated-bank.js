/* Original, parameter-generated practice variants. They are not past exam questions. */
const GENERATED_EXAM_BANK=(()=>{
 const result={sat:[],act:[],qudurat:[],tahsili:[]};
 const add=(exam,language,subject,question,value,explanation,choices,domain,family)=>{
  const answer=String(value),options=[...new Set([...(choices||[]).map(String),answer])];
  for(let d=1;options.length<4;d++){const candidate=String(Number(value)+d*3);if(!options.includes(candidate))options.push(candidate)}
  const unique=options.slice(0,4);
  if(!unique.includes(answer))unique[2]=answer;
  const index=(question.length+Number(value))%4;
  const previous=unique.indexOf(answer);[unique[index],unique[previous]]=[unique[previous],unique[index]];
  if(new Set(unique).size!==4)throw Error('Duplicate answers');
  result[exam].push({lang:language,subject,q:question,options:unique,answer:index,why:explanation,generated:true,domain,family});
 };
 const templates=[
  (n,ar)=>{const a=n%6+2,x=n%19+4,b=n+3;return [ar?`حل ${a}x + ${b} = ${a*x+b}.`:`Solve ${a}x + ${b} = ${a*x+b}.`,x,ar?`نطرح ${b} ثم نقسم على ${a}؛ x = ${x}.`:`Subtract ${b} and divide by ${a}; x = ${x}.`,[x-2,x+1,x+3]]},
  (n,ar)=>{const a=n+2,x=n%17+3,b=n+2;return [ar?`حل ${a}(x − ${b}) = ${a*x-a*b}.`:`Solve ${a}(x − ${b}) = ${a*x-a*b}.`,x,ar?`نقسم على ${a} ثم نضيف ${b}؛ x = ${x}.`:`Divide by ${a}, then add ${b}; x = ${x}.`,[x-1,x+b,x+2]]},
  (n,ar)=>{const a=n+4,b=n%8+5,v=a*b;return [ar?`مستطيل طوله ${a} cm وعرضه ${b} cm. ما المساحة؟`:`A rectangle is ${a} cm by ${b} cm. What is its area in cm²?`,v,ar?`المساحة = ${a} × ${b} = ${v} cm².`:`Area = ${a} × ${b} = ${v} cm².`,[a+b,v+2,v-b]]},
  (n,ar)=>{const b=2*(n+4),h=n%11+3,v=b*h/2;return [ar?`مثلث قاعدته ${b} cm وارتفاعه ${h} cm. ما مساحته؟`:`A triangle has base ${b} cm and height ${h} cm. Find its area in cm².`,v,ar?`المساحة = القاعدة × الارتفاع ÷ 2 = ${v} cm².`:`Area = base × height ÷ 2 = ${v} cm².`,[b*h,v+h,v+b]]},
  (n,ar)=>{const p=n%4+1,base=40*(n+2),v=base*(100+5*p)/100;return [ar?`زاد ثمن ${base} بنسبة ${5*p}%. ما الثمن الجديد؟`:`A price of ${base} increases by ${5*p}%. What is the new price?`,v,ar?`الزيادة ${v-base}؛ الثمن الجديد ${v}.`:`The increase is ${v-base}; new price is ${v}.`,[base,v-base,v+base/10]]},
  (n,ar)=>{const speed=n+6,time=n%7+2,v=speed*time;return [ar?`تتحرك مركبة بسرعة ${speed} km/h لمدة ${time} h. ما المسافة بالكيلومتر؟`:`A vehicle travels at ${speed} km/h for ${time} h. Find the distance in km.`,v,ar?`المسافة = السرعة × الزمن = ${v} km.`:`Distance = speed × time = ${v} km.`,[speed+time,v+speed,v-time]]},
  (n,ar)=>{const a=n+5,b=n%9+4,v=2*(a+b);return [ar?`طول مستطيل ${a} cm وعرضه ${b} cm. ما المحيط؟`:`A rectangle has length ${a} cm and width ${b} cm. Find its perimeter.`,v,ar?`المحيط = 2(${a} + ${b}) = ${v} cm.`:`Perimeter = 2(${a} + ${b}) = ${v} cm.`,[a+b,a*b,v+4]]},
  (n,ar)=>{const a=n+3,d=n%9+2,v=a+3*d;return [ar?`النمط: ${a}، ${a+d}، ${a+2*d}، ... ما الحد الرابع؟`:`Sequence: ${a}, ${a+d}, ${a+2*d}, ... What is the fourth term?`,v,ar?`نضيف ${d} كل مرة؛ الحد الرابع ${v}.`:`Add ${d} each time; the fourth term is ${v}.`,[a+2*d,a+4*d,v+d+1]]},
  (n,ar)=>{const a=n+2,b=n+3,v=2*a+b;return [ar?`إذا f(x) = ${a}x + ${b}، فأوجد f(2).`:`If f(x) = ${a}x + ${b}, find f(2).`,v,ar?`نعوّض x = 2 فنحصل على ${a} × 2 + ${b} = ${v}.`:`Substitute x = 2: ${a} × 2 + ${b} = ${v}.`,[a+b,2*(a+b),v+2]]},
  (n,ar)=>{const a=n+2,b=n%9+4,v=a*a+b*b;return [ar?`ما قيمة ${a}² + ${b}²؟`:`Find ${a}² + ${b}².`,v,ar?`${a}² = ${a*a} و${b}² = ${b*b}؛ المجموع ${v}.`:`${a}² = ${a*a} and ${b}² = ${b*b}; sum = ${v}.`,[a+b,a*b,v+2*a]]},
  (n,ar)=>{const a=n+3,b=n%8+2,v=3*a+b;return [ar?`متوسط الأعداد ${a}، ${a+b}، ${a+2*b} يساوي كم؟`:`Find the mean of ${a}, ${a+b}, ${a+2*b}.`,a+b,ar?`المتوسط هو العدد الأوسط ${a+b} لأن الفرق ثابت.`:`Equally spaced values have mean equal to the middle value, ${a+b}.`,[a,a+2*b,Math.floor(v/2)]]},
  (n,ar)=>{const a=n+2,b=n+3,v=a*4+b;return [ar?`في صندوق ${a*4} كرة حمراء و${b} زرقاء. كم كرة بالمجموع؟`:`A box has ${a*4} red and ${b} blue balls. How many balls altogether?`,v,ar?`نجمع ${a*4} + ${b} = ${v}.`:`Add ${a*4} + ${b} = ${v}.`,[a*4,v+2,v-b+1]]},
  (n,ar)=>{const a=n+2,b=n%9+4,v=a*b;return [ar?`نسبة الأقلام الحمراء إلى الزرقاء ${a}:${b}. إذا كان هناك ${a*a} قلمًا أحمر، فكم قلمًا أزرق؟`:`Red-to-blue pens have ratio ${a}:${b}. If there are ${a*a} red pens, how many blue pens?`,v,ar?`معامل التكبير ${a}؛ الأزرق = ${b} × ${a} = ${v}.`:`Scale by ${a}; blue pens = ${b} × ${a} = ${v}.`,[b,a+b,v+a]]},
  (n,ar)=>{const a=n+3,b=n%6+2,v=a+b;return [ar?`أوجد قيمة x إذا x − ${a} = ${b}.`:`Find x if x − ${a} = ${b}.`,v,ar?`نضيف ${a} للطرفين: x = ${v}.`:`Add ${a} to both sides: x = ${v}.`,[b-a,a-b,v+2]]},
  (n,ar)=>{const a=n+4,b=n%7+2,v=a*b;return [ar?`كم دقيقة في ${a} فترات مدة كل منها ${b} دقائق؟`:`How many minutes are in ${a} periods of ${b} minutes each?`,v,ar?`نضرب عدد الفترات في مدتها: ${a} × ${b} = ${v}.`:`Multiply periods by minutes: ${a} × ${b} = ${v}.`,[a+b,v+b,v-a]]}
 ];
 const configs=[['sat','en','Math'],['act','en','Math'],['qudurat','en','Math'],['qudurat','ar','الكمي'],['tahsili','en','Math'],['tahsili','ar','الرياضيات']];
 const mathDomains=['Algebra','Algebra','Geometry and Trigonometry','Geometry and Trigonometry','Problem-Solving and Data Analysis','Problem-Solving and Data Analysis','Geometry and Trigonometry','Algebra','Algebra','Advanced Math','Problem-Solving and Data Analysis','Problem-Solving and Data Analysis','Algebra','Algebra','Problem-Solving and Data Analysis'];
 for(let n=1;n<=60;n++)for(const [index,make] of templates.entries())for(const [exam,language,subject] of configs){const [q,v,why,wrong]=make(n,language==='ar');add(exam,language,subject,q,v,why,wrong,exam==='sat'?mathDomains[index]:undefined,exam==='sat'?'sat-math-template-'+index:undefined)}
 // Original digital SAT Reading and Writing practice, with distinct short contexts.
 const readingTopics=['a library','a science club','a museum','a garden','a research team','a community center','a school newspaper','a robotics group','a local theater','a history project'];
 for(let n=1;n<=30;n++){
  const topic=readingTopics[(n-1)%readingTopics.length],year=2010+n,old=20+n,newValue=old+5+n;
  const items=[
   [`A report on ${topic} recorded ${old} visitors in ${year} and ${newValue} the following year. The same counting method was used in both years, and no other attendance figures were reported. Which claim is supported by these data?`,['Attendance increased.','Attendance stayed the same.','Attendance fell.','The report gives no attendance data.'],0,`The figure rises from ${old} to ${newValue}.`],
   [`Choose the grammatically correct sentence about ${topic} in ${year}.`,[`The ${n+2} results was recorded.`,`The ${n+2} results were recorded.`,`The ${n+2} results is recorded.`,`The ${n+2} results be recorded.`],1,'The plural subject results takes were.'],
   [`${topic} had limited funding in ${year}. ___, its members reused materials.`,['Therefore,','Nevertheless,','For example,','Similarly,'],0,'Therefore introduces a consequence of limited funding.'],
   [`In ${year}, a team at ${topic} tried to measure how quickly a sample cooled. The measuring device stopped recording halfway through the trial, so the team repeated the procedure with a working device. According to the note, why was the trial repeated?`,['The device failed.','The result was guaranteed.','The study was completed.','No reason was given.'],0,'The note states the device failure as the reason.'],
   [`A report describes the growth of ${topic} as “gradual” after ${year}. It explains that a small change appeared in the first year and that similar changes accumulated over several later years. In this context, what does “gradual” most nearly mean?`,['Happening step by step','Occurring instantly','Completely impossible','Unrelated to time'],0,'Gradual means taking place in stages over time.'],
   [`A student argues that ${topic} expanded its work in ${year}. The student wants to add one fact that directly supports the claim, while leaving unrelated details out. Which evidence would best support it?`,[`It opened ${n+2} new programs that year.`,'It uses a blue logo.','It is near a road.','Its name contains two words.'],0,'Adding programs directly supports the claim of expansion.']
  ];
  const domains=['Information and Ideas','Standard English Conventions','Expression of Ideas','Information and Ideas','Craft and Structure','Expression of Ideas'];
  for(const [i,[q,options,answer,why]] of items.entries())result.sat.push({lang:'en',subject:'Reading and Writing',q,options,answer,why,generated:true,domain:domains[i],family:'sat-rw-original-'+i});
 }
 // Additional original short-passage styles for focused SAT Reading and Writing drills.
 for(let n=1;n<=30;n++){
  const year=2000+n,count=12+n,topic=readingTopics[(n+3)%readingTopics.length];
  const extra=[
   {domain:'Information and Ideas',q:`In ${year}, ${topic} surveyed ${count} visitors. Of these, ${n+5} preferred an earlier opening time. Which claim is supported?`,options:[`More than ${n+4} visitors preferred an earlier opening.`, 'All visitors wanted the same schedule.','The site closed permanently.','No visitors were surveyed.'],answer:0,why:`The reported count ${n+5} is greater than ${n+4}.`},
   {domain:'Information and Ideas',q:`Researchers at ${topic} tested one material in dry air and another in humid air in ${year}. The materials also differed in thickness. Why should they avoid concluding that humidity alone caused the difference?`,options:['More than one condition changed.','No measurements were taken.','Humidity was held fixed.','Both materials were identical.'],answer:0,why:'Material and thickness changed along with humidity, so the effect cannot be isolated.'},
   {domain:'Craft and Structure',q:`An article calls the recovery of ${topic} in ${year} “a slow climb.” Which interpretation best explains the phrase in context?`,options:['Improvement occurred gradually.','A person climbed a mountain.','The decline was instantaneous.','No change occurred.'],answer:0,why:'The figurative phrase describes gradual progress, not a literal climb.'},
   {domain:'Standard English Conventions',q:`The results from ${count} trials at ${topic} ___ published in ${year}. Which choice completes the sentence correctly?`,options:['were','was','is','be'],answer:0,why:'The plural subject results takes were.'},
   {domain:'Expression of Ideas',q:`The team at ${topic} wanted to compare results from ${year} with later results. Which sentence most effectively states that goal?`,options:['The team compared measurements from two periods to identify changes.','There were things and other things to think about.','The team had a team and a year.','Results are results, of course.'],answer:0,why:'The first choice precisely describes the comparison and its purpose.'},
   {domain:'Expression of Ideas',q:`At ${topic}, volunteers sorted ${count} records before checking for errors. Which transition best introduces the next step: “___, they summarized the verified data”?`,options:['Afterward','Instead','Nevertheless','For example'],answer:0,why:'Afterward signals the sequence from verification to summary.'}
  ];for(const q of extra)result.sat.push({lang:'en',subject:'Reading and Writing',...q,generated:true,family:'sat-rw-extra-'+extra.indexOf(q)})
 }
 // Nonlinear equations and function structure for the Advanced Math domain.
 for(let n=1;n<=60;n++){
  const a=n+2,b=n%9+3,larger=a+b;
  add('sat','en','Math',`The equation x² − ${a+larger}x + ${a*larger} = 0 has two roots. What is the larger root?`,larger,`Factor as (x − ${a})(x − ${larger}) = 0; the larger root is ${larger}.`,[a,a+larger,larger+2],'Advanced Math');
  const h=n+3,k=n%12+2;
  add('sat','en','Math',`For f(x) = (x − ${h})² + ${k}, what is the minimum value of f(x)?`,k,`A square is at least zero; the minimum occurs at x = ${h}, giving ${k}.`,[h,h+k,k+2],'Advanced Math');
  const base=n+3;
  add('sat','en','Math',`A quantity starts at ${base} and doubles twice. What is its final value?`,base*4,`Two doublings multiply by 2² = 4; ${base} × 4 = ${base*4}.`,[base*2,base+4,base*8],'Advanced Math');
  const root=n+4;
  add('sat','en','Math',`If x is positive and x² = ${root*root}, what is x?`,root,`The positive square root of ${root*root} is ${root}.`,[root*root,root+2,root-2],'Advanced Math');
  const scale=n+2;
  add('sat','en','Math',`A right triangle has legs ${3*scale} and ${4*scale}. Find its hypotenuse.`,5*scale,`Apply the 3–4–5 triangle scaled by ${scale}: hypotenuse = ${5*scale}.`,[3*scale,4*scale,7*scale],'Geometry and Trigonometry');
 }
 // Science practice variants, in addition to the individually authored science questions.
 for(let n=1;n<=60;n++){
  const mass=n+2,acc=n%8+2,force=mass*acc;
  for(const lang of ['en','ar'])add('tahsili',lang,lang==='ar'?'الفيزياء':'Physics',lang==='ar'?`كتلة جسم ${mass} kg وتسارعه ${acc} m/s². احسب القوة N.`:`A ${mass} kg object accelerates at ${acc} m/s². Find its force in N.`,force,lang==='ar'?`F = ma = ${mass} × ${acc} = ${force} N.`:`F = ma = ${mass} × ${acc} = ${force} N.`,[mass+acc,force+mass,force-acc]);
  const day=n%9+1,rise=n%8+2;
  add('act','en','Science',`A measured value rises from ${day} to ${day+rise}. What is the increase?`,rise,`Subtract ${day} from ${day+rise} to obtain ${rise}.`,[day,day+rise,rise+2]);
  const moles=n+2,liters=n%4+2,amount=moles*liters;
  for(const lang of ['en','ar'])add('tahsili',lang,lang==='ar'?'الكيمياء':'Chemistry',lang==='ar'?`محلول يحتوي ${amount} mol من المذاب في ${liters} L. ما التركيز بوحدة mol/L؟`:`A solution contains ${amount} mol of solute in ${liters} L. Find its concentration in mol/L.`,moles,lang==='ar'?`التركيز = ${amount} ÷ ${liters} = ${moles} mol/L.`:`Concentration = ${amount} ÷ ${liters} = ${moles} mol/L.`,[liters,amount,moles+2]);
  const cells=n+3,cycles=n%3+1,final=cells*(2**cycles);
  for(const lang of ['en','ar'])add('tahsili',lang,lang==='ar'?'الأحياء':'Biology',lang==='ar'?`بدأت مزرعة بخلايا عددها ${cells} وتضاعفت ${cycles} مرة. كم خلية الآن؟`:`A culture starts with ${cells} cells and doubles ${cycles} times. How many cells are there?`,final,lang==='ar'?`${cells} × 2^${cycles} = ${final} خلية.`:`${cells} × 2^${cycles} = ${final} cells.`,[cells*cycles,cells*2,final+cells]);
 }
 return result;
})();
