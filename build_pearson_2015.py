"""ISBN-matched Pearson Common Core book indexes and original companion work."""
from pathlib import Path
from html import escape
import json,re

root=Path(__file__).parent
out=root/'books'
out.mkdir(exist_ok=True)
manifest=json.loads((root/'pearson-2015-contents.json').read_text())['books']
books={
 'algebra1':{'title':'Algebra 1 Common Core','isbn':'9780133281149','slug':'algebra-1-common-core','cover':'https://i.ebayimg.com/images/g/QwIAAOSwdGFYnhtc/s-l500.jpg'},
 'geometry':{'title':'Geometry Common Core','isbn':'9780133281156','slug':'geometry-common-core','cover':'https://simages.biggerbooks.com/images/d/1/156/9780133281156.jpg'}
}
css='''*{box-sizing:border-box}body{margin:0;background:#f2f6fa;color:#132947;font:16px/1.6 system-ui,Arial,sans-serif}header{background:#102b4e;color:#fff;padding:18px max(22px,calc((100vw - 1120px)/2))}header a{color:#fff;text-decoration:none;font-weight:750}main{max-width:1120px;margin:auto;padding:28px 22px 80px}.hero{display:flex;gap:28px;align-items:center;background:linear-gradient(120deg,#112a54,#157888);color:white;border-radius:26px;padding:30px}.hero img{width:155px;height:200px;object-fit:contain;background:#ffffff1c;border-radius:10px}.hero h1{font-size:clamp(2rem,4vw,3.4rem);line-height:1.1;margin:5px 0}.hero p{color:#dcf6f8}.eyebrow{font-size:.76rem;letter-spacing:.13em;font-weight:900;color:#82dfd4}.note{background:#e6f3f5;border-left:4px solid #079a97;border-radius:10px;padding:15px 19px;margin:24px 0}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;margin:23px 0}.card{display:block;background:white;border:1px solid #dae7ee;border-radius:18px;padding:20px;color:#132947;text-decoration:none;min-height:125px;box-shadow:0 7px 20px #1b3c5b0c;transition:transform .2s,box-shadow .2s}.card:hover{transform:translateY(-4px);box-shadow:0 15px 26px #1b3c5b23}.card small{color:#087d84;font-weight:850}.card strong{display:block;font-size:1.1rem;margin:9px 0}.card span{color:#225aa6;font-weight:750}.lesson-list{display:grid;gap:10px;margin:22px 0}.lesson-item{display:flex;align-items:center;gap:15px;background:#fff;border:1px solid #dce6ee;border-radius:14px;padding:15px 18px;text-decoration:none;color:#162c48}.lesson-item:hover{border-color:#13a4a1}.lesson-item b{flex:1}.badge{font-size:.7rem;font-weight:850;letter-spacing:.07em;background:#e4f2ef;color:#087b71;border-radius:99px;padding:5px 10px}.badge.assessment{background:#fff0de;color:#9d6429}.badge.activity{background:#f0eafa;color:#7955a4}.content{border:1px solid #dce8ee;background:#fff;border-radius:18px;padding:22px;margin:17px 0}.content h2{margin:0 0 8px}.actions{display:flex;flex-wrap:wrap;gap:10px;margin:24px 0}.actions a,.actions button{display:inline-block;border:0;background:#1555aa;color:white;border-radius:9px;padding:10px 16px;text-decoration:none;font:750 1rem system-ui;cursor:pointer}.actions .secondary{background:#e4edf6;color:#154985}textarea{width:100%;min-height:125px;font:inherit;padding:12px;border:1px solid #b6cbdc;border-radius:8px}@media(max-width:750px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:540px){.grid{grid-template-columns:1fr}.hero{display:block}.hero img{float:right;width:100px;height:135px;margin-left:12px}.lesson-item{display:block}.badge{display:inline-block;margin:8px 0}}@media print{header,.actions{display:none}.content{break-inside:avoid}body{background:white}}'''

def page(title,body):
 return f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{escape(title)} · ahmedhosni</title><style>{css}</style></head><body><header><a href="/?curriculum=american#seriesSection">← American curriculum</a></header><main>{body}</main></body></html>'

def category(title):
 if re.search(r'Quiz|Assessment|Chapter Test|Standards Review|Multiple Choice|Short Response|Extended Response',title,re.I):return 'assessment'
 if re.search(r'Concept Byte|Performance Task|Get Ready|Pull It All Together|Chapter Review|^Review$|Algebra Review|Skills Handbook',title,re.I):return 'activity'
 return 'lesson'

# An original topic bank. It supplies a concrete model and a checkable task, not publisher text.
bank=[
 (r'order of operations|evaluating expressions',('Evaluate parentheses, powers, multiplication and division, then addition and subtraction.','3+2(5−1)=11.','Evaluate 4+3(6−2).','16')),
 (r'real numbers|number line|absolute value',('Place signed numbers relative to zero; absolute value is distance from zero.','|−7|=7 and −3<2.','Find |−9| and compare −4 with −1.','9; −4<−1.')),
 (r'adding and subtracting|multiplying and dividing real',('Use sign rules and inverse operations to combine signed numbers.','−6+9=3; −4×3=−12.','Compute −8+5 and −3×4.','−3 and −12.')),
 (r'distributive|properties of real',('Distribute a factor to every term and collect like terms.','3(x+4)=3x+12.','Expand 5(2x−3).','10x−15.')),
 (r'one-step equations|introduction to equations',('Maintain equality by applying the same inverse operation to both sides.','x+7=12 gives x=5.','Solve x−9=4.','x=13.')),
 (r'two-step equations',('Undo addition or subtraction before multiplication or division.','3x+4=16 gives 3x=12 and x=4.','Solve 2x−5=13.','x=9.')),
 (r'multi-step equations|variables on both sides',('Simplify both sides, collect variable terms on one side, then check the solution.','4x+2=2x+10 gives 2x=8, x=4.','Solve 5x−3=2x+9.','x=4.')),
 (r'literal equations|formulas',('Isolate the requested variable using inverse operations.','A=lw gives w=A/l when l≠0.','Solve P=2l+2w for w.','w=(P−2l)/2.')),
 (r'proportions|ratios|rates|conversions',('A proportion sets two equivalent ratios equal; cross multiply when denominators are nonzero.','x/5=6/10 gives 10x=30, x=3.','Solve x/4=9/12.','x=3.')),
 (r'percent|change expressed',('Percent means per hundred; percent change divides the change by the original value.','From 40 to 50 is a rise of 10/40=25%.','Find 15% of 80.','12.')),
 (r'inequalit',('Solve as with equations; reverse the inequality when multiplying or dividing by a negative number.','−2x<6 gives x>−3.','Solve −3x≥12.','x≤−4.')),
 (r'compound inequalities|unions and intersections|working with sets',('An intersection satisfies both conditions; a union satisfies either.','x>1 and x<4 gives 1<x<4.','Solve x≥−2 and x<3.','−2≤x<3.')),
 (r'variables and expressions|patterns, equations',('Define a variable, write the relationship, and test your expression with a value.','Three more than twice n is 2n+3.','Write five less than four times x.','4x−5.')),
 (r'functions|function notation|domain|range',('A function gives each allowed input exactly one output; domain lists inputs and range lists outputs.','f(x)=2x+1 gives f(3)=7.','For g(x)=x²−1, find g(−2).','3.')),
 (r'linear|slope|equations of lines|direct variation',('A line y=mx+b has slope m and y-intercept b; slope is change in y divided by change in x.','Through (1,2) and (3,6), m=(6−2)/(3−1)=2.','Find the slope through (0,1) and (2,7).','3.')),
 (r'systems|substitution|elimination',('A system solution satisfies every equation; use substitution or eliminate one variable.','x+y=7 and x−y=1 add to 2x=8, giving (x,y)=(4,3).','Solve x+y=9 and x−y=3.','(6,3).')),
 (r'exponents|scientific notation',('For equal bases, multiply by adding exponents and divide by subtracting exponents.','x³·x²=x⁵; 3×10⁴=30000.','Simplify a⁷/a³ for a≠0.','a⁴.')),
 (r'exponential|growth|decay',('An exponential rule changes by a constant factor per equal step.','P(t)=100(1.05)^t gives P(2)=110.25.','A quantity 80 doubles each step. Find it after 3 steps.','640.')),
 (r'polynomial|factoring',('Combine like terms and factor by extracting common factors or recognizing patterns.','x²−9=(x−3)(x+3).','Factor x²−16.','(x−4)(x+4).')),
 (r'quadratic|parabola',('A quadratic graph is a parabola; zeros solve ax²+bx+c=0.','x²−5x+6=(x−2)(x−3), so roots are 2 and 3.','Solve x²−7x+12=0.','x=3 or 4.')),
 (r'radical|square root',('A square root is nonnegative; isolate the radical before squaring and check for extraneous answers.','√(x+1)=3 gives x=8.','Solve √(x+4)=5.','x=21.')),
 (r'rational expressions|rational equations|inverse variation',('Factor numerator and denominator, state excluded denominator values, then simplify or solve.','(x²−4)/(x−2)=x+2 for x≠2.','Simplify (x²−9)/(x−3), with restriction.','x+3, x≠3.')),
 (r'mean|median|central tendency|dispersion',('Mean is total divided by count; median is the middle value after sorting.','For 2,4,9, mean=5 and median=4.','Find mean and median of 1,3,8.','Mean 4; median 3.')),
 (r'probability|samples|surveys',('Probability is favorable outcomes divided by equally likely outcomes; sampling methods affect bias.','A fair die gives P(even)=3/6=1/2.','Find P(rolling a number greater than 4).','2/6=1/3.')),
 (r'permutations|combinations',('Order matters for permutations and does not matter for combinations.','Choose 2 from 4 without order: 4·3/2=6.','How many ordered pairs from 3 different items without replacement?','3·2=6.')),
 (r'points, lines, and planes|measuring segments|midpoint|distance',('Coordinate distance uses the Pythagorean theorem; midpoint averages each coordinate.','Midpoint of (0,2) and (4,6) is (2,4).','Find midpoint of (−2,1) and (4,5).','(1,3).')),
 (r'measuring angles|angle pairs|lines and angles',('Supplementary angles sum to 180°; complementary angles sum to 90°.','If an angle is 65°, its supplement is 115°.','Find the complement of 32°.','58°.')),
 (r'parallel|perpendicular',('Parallel lines have equal slopes; nonvertical perpendicular slopes multiply to −1.','A line with slope 2 is perpendicular to one with slope −1/2.','Find slope perpendicular to −3.','1/3.')),
 (r'congruence|congruent',('Congruent figures match in corresponding side lengths and angle measures; SSS, SAS, ASA, AAS establish triangle congruence.','Triangles with corresponding sides 3,4,5 and 3,4,5 are congruent by SSS.','Do three equal corresponding angles alone prove congruence?','No; AAA proves similarity.')),
 (r'triangles|triangle|pythagorean',('A triangle has angle sum 180°; for a right triangle a²+b²=c².','Legs 3 and 4 give hypotenuse 5.','Find the hypotenuse for legs 5 and 12.','13.')),
 (r'polygons|quadrilaterals|parallelograms|rhombuses|rectangles|trapezoids|kites',('An n-gon has interior angle sum (n−2)×180°; special quadrilaterals add side and angle properties.','A pentagon has sum 3×180°=540°.','Find interior angle sum of a hexagon.','720°.')),
 (r'similar|similarity|dilations|proportions in triangles',('Similar figures preserve angle measures and scale all corresponding lengths by one factor.','A side of 4 scaled by 3/2 becomes 6.','A 5-unit side is dilated by factor 2. Find its image length.','10.')),
 (r'trigonometr|sines|cosines|elevation|depression',('In a right triangle, sinθ=opposite/hypotenuse, cosθ=adjacent/hypotenuse, tanθ=opposite/adjacent.','With opposite 3, adjacent 4, hypotenuse 5, sinθ=3/5.','For legs 5 and 12, find tanθ for angle opposite the side 5.','5/12.')),
 (r'translation|reflection|rotation|transformations|symmetry',('A translation adds a vector to coordinates; reflections and rotations preserve lengths.','Move (2,−1) by (3,4) to (5,3).','Translate (−1,2) by (4,−3).','(3,−1).')),
 (r'area|perimeter|circumference|circles and arcs|sector',('Area measures surface in square units; circle area is πr² and circumference is 2πr.','Radius 3 gives area 9π and circumference 6π.','Find area of a circle of radius 4.','16π square units.')),
 (r'surface area|volume|prism|cylinder|cone|sphere|cross section',('Volume measures cubic units; a prism has volume base area times height.','A box 2×3×4 has volume 24 cubic units.','Find volume of a 5×2×3 prism.','30 cubic units.')),
 (r'chords|inscribed|tangent lines|circles in the coordinate',('A circle centered at (h,k) with radius r satisfies (x−h)²+(y−k)²=r².','Center (2,−1), radius 3 gives (x−2)²+(y+1)²=9.','Write the circle centered at origin with radius 4.','x²+y²=16.')),
 (r'inductive|conditional|deductive|proof|biconditional|logic',('A proof uses justified statements; a conditional P→Q differs from its converse Q→P.','If a figure is a square then it is a rectangle; the converse is false.','Give a counterexample to “every rectangle is a square.”','A non-square 2 by 3 rectangle.')),
]

def companion(title,chapter):
 for pattern,content in bank:
  if re.search(pattern,title,re.I):return content
 for pattern,content in bank:
  if re.search(pattern,chapter,re.I):return content
 return ('Identify what is known, represent the relationship, and check the result against the stated conditions.',
         'Write down the given measurements or values, choose a suitable equation, then substitute to check.',
         f'Create and solve a numerical example of {title.lower()} and explain your choice of method.',
         'Compare your result with the original conditions and justify each step.')

for key,meta in books.items():
 chapters=[c for c in manifest[key] if c['title'] not in ('Entry-Level Assessment','End-of-Course Assessment','Common Core End-Of-Course Assessment','Skills Handbook')]
 assert len(chapters)==(12 if key=='algebra1' else 13)
 stem='savvas-'+meta['slug']
 chapter_cards=[]
 for ci,chapter in enumerate(chapters,1):
  teaching=sum(category(x)=='lesson' for x in chapter['items'])
  chapter_cards.append(f'<a class="card" href="/books/{stem}-chapter-{ci:02}.html"><small>CHAPTER {ci:02}</small><strong>{escape(chapter["title"])}</strong><span>{teaching} lessons · open index →</span></a>')
  rows=[]
  for li,title in enumerate(chapter['items'],1):
   typ=category(title)
   url=f'/books/{stem}-c{ci:02}-item-{li:02}.html'
   rows.append(f'<a class="lesson-item" href="{url}"><span class="badge {typ}">{typ.upper()}</span><b>{escape(title)}</b><span>Open →</span></a>')
   idea,example,practice,answer=companion(title,chapter['title'])
   if typ=='assessment':
    note='Original self-check for this chapter. It does not reproduce the publisher test.'
   elif typ=='activity':
    note='Original classroom activity connected to this index item.'
   else:note='Original lesson companion aligned to this listed topic.'
   body=(f'<div class="eyebrow">{escape(meta["title"])} · CHAPTER {ci:02} · {typ.upper()}</div><h1>{escape(title)}</h1><p class="note">{note}</p>'
         +f'<section class="content"><h2>Learning target</h2><p>Understand and apply {escape(title.lower())} in the context of {escape(chapter["title"].lower())}.</p></section>'
         +f'<section class="content"><h2>Explanation</h2><p>{escape(idea)}</p></section>'
         +f'<section class="content"><h2>Worked model</h2><p>{escape(example)}</p></section>'
         +f'<section class="content"><h2>Mini presentation</h2><ol><li><b>Explore:</b> What do you already know about {escape(title.lower())}?</li><li><b>Concept:</b> {escape(idea)}</li><li><b>Model:</b> {escape(example)}</li><li><b>Try:</b> {escape(practice)}</li><li><b>Discuss:</b> Explain why your answer fits the original conditions.</li></ol></section>'
         +f'<section class="content"><h2>Practice and self-check</h2><p>{escape(practice)}</p><label for="response">Your solution</label><textarea id="response" aria-label="Your solution"></textarea><details><summary>Show model answer</summary><p>{escape(answer)}</p></details></section>'
         +f'<section class="content"><h2>Activity</h2><p>Draw, graph, or model an additional example of {escape(title.lower())}. Explain which properties remain true after changing one value or condition.</p></section>'
         +f'<div class="actions"><a href="/books/{stem}-chapter-{ci:02}.html">← Chapter index</a><button onclick="window.print()">Print / save PDF</button></div>')
   (out/f'{stem}-c{ci:02}-item-{li:02}.html').write_text(page(f'{title} · {meta["title"]}',body))
  chbody=(f'<div class="eyebrow">{escape(meta["title"])} · ISBN {meta["isbn"]}</div><h1>Chapter {ci}: {escape(chapter["title"])}</h1>'
          +f'<p class="note">{len(rows)} index entries, including lessons, activities, reviews, and assessments. Select an entry for an original companion page.</p>'
          +f'<div class="actions"><a href="/books/{stem}.html">← All chapters</a></div><div class="lesson-list">{"".join(rows)}</div>')
  (out/f'{stem}-chapter-{ci:02}.html').write_text(page(f'Chapter {ci}: {chapter["title"]}',chbody))
 overview=(f'<section class="hero"><img src="{meta["cover"]}" alt="{escape(meta["title"])} cover"><div><div class="eyebrow">AMERICAN · PEARSON COMMON CORE · ISBN {meta["isbn"]}</div><h1>{escape(meta["title"])}</h1><p>Choose a chapter, then a lesson, activity, or assessment.</p></div></section>'
           +'<p class="note">The chapter and item index matches the ISBN shown. Explanations, examples, and practice are original study companions; they are not scanned book pages or publisher tests.</p>'
           +f'<div class="grid">{"".join(chapter_cards)}</div>')
 (out/f'{stem}.html').write_text(page(meta['title'],overview))
 print(meta['title'],len(chapters),'chapters',sum(len(c['items']) for c in chapters),'entries')
