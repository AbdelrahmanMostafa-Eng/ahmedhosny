"""Original study hub for the 148-lesson Saxon Calculus, second edition."""
from pathlib import Path
from html import escape

root = Path(__file__).parent
out = root / 'books'
out.mkdir(exist_ok=True)
groups = [
'''Real numbers and algebra review|Calculator and concept review|Logic: converse and contrapositive|Radians and trigonometric ratios|Applied algebra problems|Function notation and domain|Unit circle and sinusoidal graphs|Trigonometric identities|Absolute value and logarithms|Polynomials and rational roots|Continuity and one-sided limits|Angle identities and logarithmic graphs|Inverse trigonometric functions|Limits of functions|Intervals, tangents, and monotonicity|Logarithm rules and exponential equations''',
'''Infinite limits|Operations and composition of functions|Derivative as a slope|Change of logarithm base and conics|Graph translations and rational functions|Binomial expansion and conic equations|Trigonometric functions and conic graphs|Derivative notation and power rule|Derivative constant multiple and sum rules|Derivatives of exponential and trigonometric functions|Tangent lines and higher derivatives|Rational function graphs and a special limit|Differentials and historical notation|Tangent and reciprocal function graphs|Product rule|Antiderivatives and indefinite integrals|Polynomial factors and graphs|Implicit differentiation''',
'''Basic integral rules|Critical points|Differentiation through substitution|Sums and integrals|Upper, lower, and midpoint sums|Units and normal lines|Rational graphs with repeated factors|Quotient rule|Area as a limiting sum|Chain rule and symmetric derivative|Using the first derivative for extrema|Related rates|Fundamental theorem and definite integrals|Derivatives of trigonometric functions|Concavity and derivative tests|Composite function derivatives|Finding antiderivatives|Optimization problems|Numerical integration|Velocity and acceleration|Maclaurin polynomials|Further antiderivatives|Definite integral properties|Inverse functions|Areas by integration|Area between curves|Interpreting first and second derivatives|Work, distance, and rates|Closed interval extrema|Inverse trigonometric derivatives''',
'''Falling body models|Substitution in integrals|Integrating with respect to y|Even and odd functions|Integration by parts I|Limit laws and special limits|Disk method for solids|Derivatives of general exponentials and logs|Integrals of exponentials and logs|Fluid force|Continuity of functions|Integrating odd sine and cosine powers|Pumping fluids|Particle motion I|L’Hôpital’s rule|Rational asymptotes|Washer method for solids|Continuity and differentiability|Integrating even sine and cosine powers|Logarithmic differentiation|Mean value theorem|Even and odd function rules|Shell method for solids|Separable differential equations|Average value of a function|Particle motion II|Indeterminate product and difference forms|Derivative of inverse functions|Newton’s method|Solids about displaced axes|Trapezoidal rule|Absolute value derivatives and integrals|Volumes from cross sections|Fundamental theorem, part two|Linear approximation|Integrating powers of tangent and secant|Sine limit and derivative proof|Derivatives of natural log and exponential|Fundamental theorem proof and epsilon-delta''',
'''Slope fields and differential equation graphs|Sequences and sequence limits|Parametric curves and slopes|Polar coordinates and equations|Vectors and operations|Arc length of Cartesian curves|Rose curves|Exponential indeterminate forms|Trig substitution foundations|Trig substitution|Arc length of parametric curves|Partial fractions I and logistic growth|Introducing series|Geometric and telescoping series|Limacons and lemniscates|Second derivatives of parametric curves|Partial fractions II|Series convergence and indexing|Integration by parts II|Vector functions|Implicit differentiation II|Improper integrals with infinite limits|Partial fractions III|p-series|Comparison and integral tests|Polar enclosed areas|Ratio and root tests|Improper integrals with unbounded integrands|Limit comparison test|Euler’s method|Slopes of polar curves|Absolute convergence|Chain rule with the fundamental theorem|Piecewise integration|Conditional convergence|Alternating series approximation|Projectile motion|Taylor series|Vector velocity and acceleration|Binomial series|Taylor remainder|Power series convergence|Differentiating and integrating power series|Substitution in power series|Integral approximation using power series'''
]
titles = [x.strip() for group in groups for x in group.split('|')]
assert len(titles) == 148, len(titles)

# These original worked examples are written for the site, not transcribed from Saxon.
detail = {
1: ('Classify numbers as rational or irrational and use the order of operations.',
    'A rational number can be written as a fraction of integers with a nonzero denominator. Every integer is rational; √2 is irrational.',
    'Compute 3 − 2(4 − 7): first 4 − 7 = −3, then 2(−3) = −6, so 3 − (−6) = 9.',
    'Classify −5, 0.75, and √3. Evaluate 4 + 3(2 − 5).', '−5 and 0.75 are rational; √3 is irrational. The expression equals −5.'),
2: ('Check algebraic simplification and estimate answers with a graphing calculator.',
    'A calculator helps test a conjecture, but algebra explains why a result holds. Always check parentheses and the viewing window.',
    'For f(x)=x²−4, evaluating f(3) gives 9−4=5; graphing shows the zeros at x=−2 and x=2.',
    'Evaluate f(−1) and solve x²−4=0.', 'f(−1)=−3; the zeros are −2 and 2.'),
3: ('Distinguish a statement, converse, inverse, and contrapositive.',
    'For “if P, then Q,” the contrapositive is “if not Q, then not P.” These two statements are logically equivalent.',
    'If n is divisible by 4, then n is even. Its contrapositive: if n is odd, then n is not divisible by 4.',
    'Write the converse and contrapositive of “if x=2, then x²=4.”',
    'Converse: if x²=4, then x=2 (false for x=−2). Contrapositive: if x²≠4, then x≠2.'),
4: ('Convert degrees to radians and use sine, cosine, and tangent in all quadrants.',
    'Radians measure arc length divided by radius. A full turn is 2π radians, so 180°=π radians.',
    'Convert 135°: 135×π/180=3π/4. Its reference angle is π/4, giving sin(3π/4)=√2/2.',
    'Convert 300° to radians and determine the sign of cosine.', '300°=5π/3; cosine is positive in quadrant IV.'),
5: ('Represent a word problem using variables and check units.',
    'Define the unknown before forming an equation. Translate relationships into expressions, solve, and check against the context.',
    'A taxi costs $4 plus $2 per mile. For a $20 trip: 4+2m=20, so m=8 miles.',
    'A ticket costs $7 plus a $3 fee. How many tickets cost $31?', '4 tickets because 7t+3=31.'),
6: ('Read a function rule, domain, range, and graph.',
    'A function gives each allowed input exactly one output. The domain is the set of inputs; the range is the resulting outputs.',
    'For f(x)=2x+1 with domain {0,1,2}, the range is {1,3,5}.',
    'For g(x)=x² with domain {−2,0,3}, list its range.', '{0,4,9}.'),
7: ('Locate unit-circle points and interpret amplitude and period.',
    'The unit-circle point at angle θ is (cos θ,sin θ). For y=A sin(Bx), amplitude is |A| and period is 2π/|B|.',
    'For y=3 sin(2x), amplitude=3 and period=π. At θ=π/2 the unit-circle point is (0,1).',
    'Find the amplitude and period of y=−2 cos(4x).', 'Amplitude 2; period π/2.'),
8: ('Use Pythagorean identities and relate complementary angles.',
    'The unit circle gives sin²θ+cos²θ=1. Divide by cos²θ (when cos θ≠0) to obtain 1+tan²θ=sec²θ.',
    'If sin θ=3/5 and θ is acute, cos θ=4/5 because cos²θ=1−9/25=16/25.',
    'For acute θ with cos θ=5/13, find sin θ.', 'sin θ=12/13.'),
9: ('Relate absolute value to distance and evaluate basic logarithms.',
    '|x−a| is the distance from x to a on the number line. log_b(a)=c means b^c=a, for b>0 and b≠1.',
    '|−3−2|=5. Also log₁₀(1000)=3 because 10³=1000.',
    'Solve |x−4|=3 and evaluate log₂(32).', 'x=1 or 7; log₂(32)=5.'),
10: ('Divide polynomials and test possible rational roots.',
    'For polynomial P, dividing by x−a leaves remainder P(a). A rational root p/q in lowest terms divides the constant/leading coefficient.',
    'P(x)=x²−5x+6 has P(2)=0; thus x−2 is a factor and P(x)=(x−2)(x−3).',
    'Find the remainder on division of x²+2x+1 by x+1.', 'P(−1)=0.'),
11: ('Estimate one-sided limits and decide continuity at a point.',
    'A function is continuous at a when the left and right limits agree with f(a). A jump makes the two one-sided limits differ.',
    'For f(x)=x+1 when x<2 and f(x)=5 when x≥2, the left limit at 2 is 3, the right limit is 5; f is not continuous.',
    'For g(x)=x² except g(2)=0, find the limit as x→2 and test continuity.', 'The limit is 4, while g(2)=0, so not continuous.'),
12: ('Apply angle addition and double-angle identities.',
    'sin(a+b)=sin a cos b+cos a sin b; sin(2a)=2 sin a cos a.',
    'sin(π/6+π/3)=sin(π/2)=1, also (1/2)(1/2)+(√3/2)(√3/2)=1.',
    'Use the double-angle formula when sin a=3/5 and cos a=4/5.', 'sin(2a)=24/25.')
}

for line in (root/'saxon_lesson_details.tsv').read_text().splitlines():
    number, explanation, example, practice, answer = line.split('|')
    number = int(number)
    assert number not in detail and 13 <= number <= 148
    detail[number] = (f'Understand and apply {titles[number-1].lower()}.', explanation, example, practice, answer)
assert set(detail) == set(range(1,149)), sorted(set(range(1,149)) - set(detail))

css='''*{box-sizing:border-box}body{margin:0;background:#f5f7fb;color:#162945;font:16px/1.6 system-ui,Arial,sans-serif}header{background:#102344;color:white;padding:17px max(20px,calc((100vw - 1100px)/2))}a{color:#15579b}header a{color:white;text-decoration:none}main{max-width:1100px;margin:0 auto;padding:28px 20px 80px}.hero{display:flex;gap:28px;align-items:center;padding:28px;background:linear-gradient(125deg,#172945,#426385);color:white;border-radius:25px}.hero img{width:170px;max-height:230px;object-fit:contain;border-radius:8px}.hero h1{font-size:clamp(2rem,4vw,3.2rem);line-height:1.12;margin:4px 0}.hero p{color:#e3eef9}.eyebrow{letter-spacing:.14em;color:#9fe1df;font-weight:800;font-size:.78rem}.notice{background:#eaf4f5;border-left:4px solid #11a69e;border-radius:10px;padding:15px 19px;margin:24px 0}.filters{display:flex;flex-wrap:wrap;gap:8px;margin:26px 0}.filters a{border-radius:100px;background:#e7eef7;padding:8px 12px;text-decoration:none;font-weight:700}.unit{margin:28px 0 38px}.unit h2{border-bottom:2px solid #dbe5ef;padding-bottom:7px}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.card{background:white;border:1px solid #dce5ee;border-radius:16px;padding:17px;text-decoration:none;color:#162945;min-height:130px;display:flex;flex-direction:column;justify-content:space-between}.card:hover{border-color:#268e99;box-shadow:0 10px 20px #1634501a}.card small{color:#247885;font-weight:850}.card strong{line-height:1.3}.card span{color:#1857a1;font-weight:750;font-size:.87rem}.content{background:white;border-radius:20px;border:1px solid #dce5ee;margin-top:20px;padding:24px}.content h2{margin-top:0}.actions{display:flex;flex-wrap:wrap;gap:10px;margin:25px 0}.actions a,.actions button{border:0;background:#1553ae;color:#fff;border-radius:9px;padding:11px 15px;text-decoration:none;font:700 1rem system-ui;cursor:pointer}.actions .secondary{background:#e7eff7;color:#174d87}ol{padding-left:24px}@media(max-width:760px){.grid{grid-template-columns:repeat(2,1fr)}}@media(max-width:540px){.grid{grid-template-columns:1fr}.hero{display:block}.hero img{width:110px;float:right;margin-left:12px}}@media print{header,.actions,.filters{display:none}.content{border:0}body{background:white}}'''

def page(title,body):
 return f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{escape(title)} · ahmedhosni</title><style>{css}</style></head><body><header><a href="/?curriculum=american#seriesSection">← American curriculum</a></header><main>{body}</main></body></html>'

intro='''<section class="hero"><img src="/assets/saxon-calculus-testing-cover.jpeg" alt="Saxon Calculus, second edition, Homeschool Testing Book cover"><div><div class="eyebrow">SAXON · SECOND EDITION</div><h1>Calculus with Trigonometry and Analytic Geometry</h1><p>148 numbered lessons in the matching student textbook. The photograph shows the Homeschool Testing Book, a separate assessment component.</p></div></section>'''
sections=[]
for start in range(1,149,10):
 end=min(start+9,148)
 cards=[]
 for n in range(start,end+1):
  label='Study lesson →'
  cards.append(f'<a class="card" href="/books/saxon-calculus-lesson-{n:03}.html"><small>LESSON {n:03}</small><strong>{escape(titles[n-1])}</strong><span>{label}</span></a>')
 sections.append(f'<section class="unit" id="unit-{start}"><h2>Lessons {start}–{end}</h2><div class="grid">{"".join(cards)}</div></section>')
 filters=''.join(f'<a href="#unit-{start}">{start}–{min(start+9,148)}</a>' for start in range(1,149,10))
index=(intro+'<p class="notice">The numbered index follows the second-edition student textbook. Every entry opens an original study guide, a presentation, and a printable practice sheet. Topics are paraphrased; publisher exercises and test forms are not copied.</p>'
       +f'<nav class="filters" aria-label="Lesson ranges">{filters}</nav>'+''.join(sections)
       +'<p class="notice">Publisher tests and exercise pages are not reproduced. The teaching examples here are original.</p>')
(out/'saxon-calculus-second-edition.html').write_text(page('Saxon Calculus, second edition',index))

for n,title in enumerate(titles,1):
 back='<div class="actions"><a href="/books/saxon-calculus-second-edition.html#unit-'+str((n-1)//10*10+1)+'">← Lesson index</a>'
 if n>1:back+=f'<a class="secondary" href="/books/saxon-calculus-lesson-{n-1:03}.html">Previous</a>'
 if n<148:back+=f'<a class="secondary" href="/books/saxon-calculus-lesson-{n+1:03}.html">Next</a>'
 back+='</div>'
 goal,explain,example,practice,answer=detail[n]
 body=(f'<div class="eyebrow">LESSON {n:03} · ORIGINAL STUDY GUIDE</div><h1>{escape(title)}</h1>'
       +f'<section class="content"><h2>Learning goal</h2><p>{escape(goal)}</p></section>'
       +f'<section class="content"><h2>Explain the idea</h2><p>{escape(explain)}</p></section>'
       +f'<section class="content"><h2>Worked example</h2><p>{escape(example)}</p></section>'
       +f'<section class="content"><h2>Try it yourself</h2><p>{escape(practice)}</p><details><summary>Show solution</summary><p>{escape(answer)}</p></details></section>'
       +f'<section class="content"><h2>Class activity</h2><ol><li>Predict a method for the practice question: {escape(practice)}</li><li>Explain the key step to a partner.</li><li>Change one condition in the worked example and compare the result.</li><li>Check your result using the principle in the explanation.</li></ol></section>'
       +f'<div class="actions"><a href="/books/saxon-calculus-slides-{n:03}.html">Open presentation ↗</a><a class="secondary" href="/books/saxon-calculus-practice-{n:03}.html">Practice and self-check ↗</a><button onclick="window.print()">Print / save PDF</button></div>')
 (out/f'saxon-calculus-lesson-{n:03}.html').write_text(page(f'Lesson {n}: {title}',back+body+back))

 slides=[('Start here',goal),('Key idea',explain),('Worked example',example),('Your turn',practice),('Review answer',answer)]
 slides_html=''.join(f'<section class="slide" id="slide-{i}" {"hidden" if i else ""}><small>LESSON {n:03} · {i+1} / 5</small><h2>{escape(head)}</h2><p>{escape(copy)}</p></section>' for i,(head,copy) in enumerate(slides))
 slide_css='''<style>body{background:#0e203d;color:white}main{max-width:1100px}.slide{min-height:min(65vh,620px);padding:clamp(30px,6vw,80px);background:linear-gradient(130deg,#12395f,#168c91);border-radius:26px;margin-top:20px;display:flex;flex-direction:column;justify-content:center}.slide[hidden]{display:none}.slide small{color:#b5f1e6;font-weight:850;letter-spacing:.15em}.slide h2{font-size:clamp(2rem,5vw,4rem);line-height:1.1}.slide p{font-size:clamp(1.2rem,2.7vw,2.2rem);line-height:1.5;max-width:850px}.controls{display:flex;gap:12px;align-items:center;margin:20px 0}.controls button{border:0;background:#fff;color:#103253;padding:12px 20px;border-radius:9px;font:750 1rem system-ui;cursor:pointer}.controls span{margin-left:auto}@media print{.slide{break-after:page;min-height:80vh}.slide[hidden]{display:flex}.controls{display:none}}</style>'''
 slide_js='''<script>let current=0;const slides=[...document.querySelectorAll('.slide')];function go(delta){current=Math.max(0,Math.min(slides.length-1,current+delta));slides.forEach((s,i)=>s.hidden=i!==current);document.getElementById('counter').textContent=(current+1)+' / '+slides.length}document.getElementById('prev').onclick=()=>go(-1);document.getElementById('next').onclick=()=>go(1);document.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)})</script>'''
 deck=(slide_css+f'<p><a style="color:#b5f1e6" href="/books/saxon-calculus-lesson-{n:03}.html">← Lesson details</a></p><h1>{escape(title)}</h1>'+slides_html+'<div class="controls"><button id="prev">← Previous</button><button id="next">Next →</button><span id="counter">1 / 5</span></div>'+slide_js)
 (out/f'saxon-calculus-slides-{n:03}.html').write_text(page(f'Lesson {n} presentation',deck))

 practice_page=(f'<div class="eyebrow">LESSON {n:03} · ORIGINAL PRACTICE</div><h1>{escape(title)}</h1>'
                +f'<section class="content"><h2>Recall</h2><p>{escape(explain)}</p></section>'
                +f'<section class="content"><h2>Worked model</h2><p>{escape(example)}</p></section>'
                +f'<section class="content"><h2>Your question</h2><p>{escape(practice)}</p><label for="studentAnswer">Write your reasoning and answer:</label><br><textarea id="studentAnswer" style="width:100%;min-height:140px;font:inherit;padding:12px" aria-label="Your response"></textarea><details><summary>Check a model answer</summary><p>{escape(answer)}</p></details></section>'
                +f'<section class="content"><h2>Extend the activity</h2><p>Change one number, interval, or condition in the question. Solve your new version and explain whether the method changes.</p></section>'
                +f'<div class="actions"><a href="/books/saxon-calculus-lesson-{n:03}.html">← Explanation</a><button onclick="window.print()">Print / save PDF</button></div>')
 (out/f'saxon-calculus-practice-{n:03}.html').write_text(page(f'Lesson {n} practice',practice_page))

print('Built Saxon Calculus index, 148 study guides, 148 presentations, and 148 practice forms')
