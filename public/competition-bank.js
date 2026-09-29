/* Original competition-style practice; no organizer's past questions are copied. */
const CONTEST_BANK=(()=>{
 const bank={kangaroo:[],nsmo:[],imo:[],amc:[],ukmt:[],sasmo:[],imc:[]};
 function push(target,subject,q,value,why,wrong){const correct=String(value),options=[correct,...wrong.map(String)].filter((x,i,a)=>a.indexOf(x)===i);for(let d=1;options.length<4;d++){const choice=String(Number(value)+d*7);if(!options.includes(choice))options.push(choice)}const answer=(q.length+Number(value))%4;[options[0],options[answer]]=[options[answer],options[0]];target.push({subject,q,options,answer,why,type:'choice'})}
 const math=[];
 for(let n=2;n<=61;n++){
  const a=n+3,b=n%6+2;
  push(math,'Mathematics',`A club has ${a} members. Each pair shakes hands once. How many handshakes occur?`,a*(a-1)/2,`Each of ${a} members meets ${a-1} others; divide by 2 to avoid double counting.`,[a*(a-1),a-1,a*(a-2)/2]);
  push(math,'Mathematics',`What is the remainder when ${5*n+3} is divided by 5?`,3,`The multiple ${5*n} leaves remainder 0; add 3.`,[0,1,2]);
  push(math,'Mathematics',`A row has ${a} equally spaced posts. How many gaps are there between consecutive posts?`,a-1,`A row of ${a} posts creates one fewer gap: ${a-1}.`,[a,a+1,a-2]);
  push(math,'Mathematics',`The sum of the first ${a} positive integers is:`,a*(a+1)/2,`Use ${a}(${a}+1) ÷ 2 = ${a*(a+1)/2}.`,[a*a,a*(a-1)/2,a*(a+1)]);
  push(math,'Mathematics',`A rectangular grid has ${a} columns and ${b} rows. How many unit squares does it contain?`,a*b,`Each of ${b} rows has ${a} squares, giving ${a*b}.`,[a+b,2*(a+b),a*b+b]);
  push(math,'Mathematics',`A number is doubled, then ${b} is added, giving ${2*a+b}. What was the number?`,a,`Undo the addition and divide by 2: (${2*a+b} − ${b}) ÷ 2 = ${a}.`,[a+b,2*a,a+2]);
  push(math,'Mathematics',`A staircase uses 1 block in the first row, 2 in the next, up to ${b} blocks. How many blocks in all?`,b*(b+1)/2,`The triangular sum is ${b}(${b}+1) ÷ 2.`,[b*b,b*(b-1)/2,2*b]);
  push(math,'Mathematics',`Among ${a} consecutive integers, how many are needed to guarantee two have the same parity?`,3,'There are only two parity classes: odd and even. Three selections guarantee a pair.',[1,2,4]);
  push(math,'Mathematics',`A regular polygon has ${a} sides. How many diagonals does it have?`,a*(a-3)/2,`Each vertex connects to ${a-3} non-neighboring vertices; divide ${a}(${a-3}) by 2.`,[a*(a-3),a*(a-1)/2,a-3]);
  push(math,'Mathematics',`If ${a} identical boxes hold ${a*b} pencils altogether, how many pencils are in each box?`,b,`Divide ${a*b} by ${a} to get ${b}.`,[a,a+b,a*b]);
  push(math,'Mathematics',`The side of a square grows from ${a} cm to ${a+1} cm. By how many cm² does its area increase?`,2*a+1,`(${a}+1)² − ${a}² = ${2*a+1}.`,[1,a+1,a*a]);
  push(math,'Mathematics',`What is the smallest positive integer larger than ${a} that is divisible by ${a+1}?`,a+1,`${a+1} is itself the first positive multiple larger than ${a}.`,[a,a+2,2*(a+1)]);
 }
 // Original visual aids for the relevant Kangaroo practice variants.
 function diagram(kind,a,b){const lines=kind==='grid'?Array.from({length:a+1},(_,i)=>`<line x1="${16+i*280/a}" y1="20" x2="${16+i*280/a}" y2="160"/>`).join('')+Array.from({length:b+1},(_,i)=>`<line x1="16" y1="${20+i*140/b}" x2="296" y2="${20+i*140/b}"/>`).join(''):`<rect x="40" y="30" width="120" height="120" fill="#cff2e6"/><rect x="40" y="30" width="150" height="150" fill="none" stroke="#174967" stroke-width="3"/><path d="M160 30V150H40" fill="none" stroke="#174967" stroke-width="3"/><text x="86" y="169">${a} cm</text><text x="160" y="195">+1 cm</text>`;const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="320" height="210" viewBox="0 0 320 210"><rect width="320" height="210" rx="12" fill="#f3fbf7"/>${kind==='grid'?`<g stroke="#174967" stroke-width="1">${lines}</g><text x="90" y="190" fill="#174967" font-size="13">${a} columns · ${b} rows</text>`:lines}</svg>`;return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)}
 for(let n=2;n<=61;n++){const a=n+3,b=n%6+2;const grid=math[(n-2)*12+4],square=math[(n-2)*12+10];grid.figure=diagram('grid',a,b);square.figure=diagram('square',a,b)}
 const expandedMath=[];
 for(let n=2;n<=61;n++){
  const old=math.slice((n-2)*12,(n-1)*12),more=[],a=n+4,b=n%7+3,c=n%5+2;
  push(more,'Logic',`A code has two digits. Their sum is ${(n%5+5)+4}, and the tens digit is ${(n%5+5)-4} more than the ones digit. What is the ones digit?`,4,`Let the ones digit be u. Then u+(u+${(n%5+5)-4})=${(n%5+5)+4}, so u=4.`,[2,3,5]);
  push(more,'Counting',`At a fair, ${a} children each receive one card. Every pair of children then shares a high five exactly once. How many high fives happen?`,a*(a-1)/2,`Count ordered pairs and divide by 2: ${a}×${a-1}÷2.`,[a*(a-1),a*a,a*(a+1)/2]);
  push(more,'Patterns',`A train of tiles repeats red, blue, blue, green. How many blue tiles are in the first ${4*n+3} positions?`,2*n+2,`Each full cycle has 2 blue tiles, and the next 3 positions add 2 more.`,[2*n,2*n+1,2*n+3]);
  push(more,'Number sense',`A box contains ${a*b} counters. They are arranged in ${a} equal rows. After one counter is removed from every row, how many remain?`,a*(b-1),`Each row has ${b} counters, then ${b-1}; multiply by ${a}.`,[a*b,a*b-1,b-1]);
  push(more,'Geometry',`A ${a} cm by ${b} cm rectangle is cut into two equal rectangles along the ${a} cm side. What is the combined area of both pieces?`,a*b,`Cutting and rearranging preserves the original area, ${a}×${b}.`,[a*b/2,2*a*b,2*(a+b)]);
  push(more,'Reasoning',`A clock shows 9:00. A workshop lasts ${b} hours and then pauses for ${c} hours. At which hour does the pause end?`,9+b+c,`Add both durations to 9:00: 9+${b}+${c}.`,[9+b,9+c,b+c]);
  push(more,'Combinatorics',`In a group of ${a} people, ${b} like chess and ${Math.min(c,b-1)} like both chess and puzzles. How many chess players like only chess?`,b-Math.min(c,b-1),`Subtract those counted in both from the chess group: ${b}−${Math.min(c,b-1)}.`,[b,b+Math.min(c,b-1),a-b]);
  push(more,'Number theory',`A number leaves remainder ${c} when divided by ${b+2}. What is the remainder after adding ${b+2} to it?`,c,`Adding one full divisor does not change the remainder.`,[0,c+1,b+2]);
  push(more,'Geometry',`A path follows three sides of a square of side ${b} m. How far does the walker travel?`,3*b,`Three equal sides give 3×${b}.`,[b*b,4*b,2*b]);
  push(more,'Ratio',`A recipe uses ${b} cups of flour for ${c} cakes. For twice as many cakes, how many cups of flour are needed?`,2*b,`Doubling the output doubles the flour: 2×${b}.`,[b,b+c,2*c]);
  push(more,'Probability',`A bag has ${a} numbered cards and exactly ${c} are marked with a star. How many are not marked?`,a-c,`Subtract the ${c} marked cards from the ${a} total.`,[c,a,a+c]);
  push(more,'Spatial reasoning',`A cube has 6 faces. If ${c} faces are painted blue and the others yellow, how many are yellow?`,6-c,`There are 6 faces altogether; subtract the blue faces.`,[c,6,6+c]);
  expandedMath.push(...old,...more)
 }
 for(const id of ['amc','ukmt','sasmo'])bank[id]=expandedMath.map(q=>({...q}));
 // Longer, multi-step original puzzles interleaved into Kangaroo preparation.
 const kangaroo=[];for(let n=2;n<=61;n++){kangaroo.push(...expandedMath.slice((n-2)*24,(n-1)*24).map(q=>({...q})));const k=n%8+3,extra=[];
 push(extra,'Logic and patterns',`A robot starts on square 1 and moves forward ${k} squares, backward 2 squares, then forward ${k+1} squares. It repeats this entire three-move pattern once more. On which numbered square does it finish?`,1+2*(2*k-1),`One full pattern changes the position by ${k} − 2 + ${k+1} = ${2*k-1}. Starting at 1, two patterns end at ${1+2*(2*k-1)}.`,[1+2*k,1+2*(2*k+1),2*k-1]);
 push(extra,'Counting and reasoning',`A school gives each of ${k+4} teams one colored badge. Every pair of teams then exchanges exactly one postcard. After the exchange, ${k} postcards are lost. How many postcards remain?`,(k+4)*(k+3)/2-k,`There are (${k+4} × ${k+3}) ÷ 2 pairs. Subtract the ${k} lost postcards.`,[(k+4)*(k+3)/2,(k+4)*(k+3)-k,(k+4)*(k+3)/2+k]);
 kangaroo.push(...extra)}bank.kangaroo=kangaroo;bank.nsmo=expandedMath.map(q=>({...q}));
 for(const q of GENERATED_EXAM_BANK.tahsili.filter(q=>q.lang==='en'&&['Physics','Chemistry','Biology'].includes(q.subject)))bank.nsmo.push({...q,type:'choice'});
 for(const q of GENERATED_EXAM_BANK.act.filter(q=>q.subject==='Science'))bank.nsmo.push({...q,subject:'Science',type:'choice'});
 // Separate original subject questions for NSMO practice, grouped by form.
 for(let n=1;n<=15;n++){
  const a=n+4,b=n%5+2;
  const curated=(subject,q,v,why,wrong)=>{const set=[];push(set,subject,q,v,why,wrong);set[0].nsmoCurated=true;bank.nsmo.push(set[0])};
  curated('Physics',`A cart travels ${a*b} m in ${b} s at constant speed. Find its speed in m/s.`,a,`Speed is distance divided by time: ${a*b}÷${b}=${a}.`,[b,a+b,a*b]);
  curated('Physics',`A force of ${a*b} N acts on a ${a} kg object. What acceleration results in m/s²?`,b,`Newton's law gives acceleration = force ÷ mass.`,[a,a+b,a*b]);
  curated('Physics',`A lamp uses ${a} J of energy each second. How much energy in ${b} s?`,a*b,`Power is energy per second, so multiply ${a}×${b}.`,[a+b,a*b+b,a]);
  curated('Physics',`A wave has frequency ${a} Hz and wavelength ${b} m. What is its speed in m/s?`,a*b,`Wave speed = frequency × wavelength.`,[a+b,a*b+a,b]);
  curated('Chemistry',`An atom has ${a} protons. What is its atomic number?`,a,'Atomic number equals proton count.',[a+1,a-1,2*a]);
  curated('Chemistry',`A neutral atom contains ${a} protons. How many electrons does it have?`,a,'Neutrality means equal numbers of protons and electrons.',[a+1,a-1,2*a]);
  curated('Chemistry',`A solution has ${a*b} mol of solute in ${b} L. Find concentration in mol/L.`,a,`Concentration = amount ÷ volume.`,[b,a*b,a+b]);
  curated('Chemistry',`A sample has mass ${a*b} g and volume ${b} cm³. Find density in g/cm³.`,a,`Density is mass divided by volume.`,[b,a+b,a*b]);
  curated('Biology',`A culture starts with ${a} cells and divides once. How many cells result?`,2*a,'Each original cell produces two cells.',[a,a+2,4*a]);
  curated('Biology',`A food chain has ${a} plants eaten by herbivores. Which level is the producer?`,1,'The first trophic level contains producers, such as plants.',[2,3,4]);
  curated('Biology',`A plant receives ${b} hours of light and ${a} hours of darkness. How many hours were recorded in total?`,a+b,'Add the durations of light and darkness.',[a,b,a*b]);
  curated('Biology',`In a DNA model, ${a} A bases pair with T bases. How many T bases are paired with them?`,a,'A pairs with T one to one.',[a+1,a-1,2*a]);
  curated('Science',`A graph shows a value rising from ${a} to ${a+b}. What is the increase?`,b,'Subtract initial from final value.',[a,a+b,a-b]);
  bank.nsmo.push({subject:'Science',q:`In a fair test with ${a} plants, water is kept constant and light changes. Which factor is controlled?`,options:['Water','Light','Temperature','Number of leaves'],answer:0,why:'Water is held constant; light is the changed factor.',type:'choice',nsmoCurated:true});
  curated('Science',`A thermometer reads ${a+b}°C before cooling and ${a}°C after. What is the decrease?`,b,'Subtract the final temperature from the initial.',[a,a+b,a-b]);
  curated('Informatics',`What decimal value does binary ${(a).toString(2)} represent?`,a,'Sum the powers of two in the binary numeral.',[a-1,a+1,2*a]);
  curated('Informatics',`A loop repeats ${a} times and adds ${b} to a total each time. Starting at 0, what is the final total?`,a*b,'Add the same amount ${a} times.',[a+b,a*b+b,a]);
  curated('Informatics',`An array has ${a} entries indexed from 0. What is the index of its final entry?`,a-1,'Zero-based indexing runs from 0 to length minus one.',[a,a+1,a-2]);
 }
 for(let n=1;n<=70;n++){const binary=(n+4).toString(2),v=n+4;push(bank.nsmo,'Informatics',`The binary numeral ${binary} represents what decimal number?`,v,`Expand the place values of ${binary} in powers of 2 to obtain ${v}.`,[v+1,v-1,v*2])}
 const proofs=[
  ['Number Theory','Prove that the square of every odd integer is odd.','Write an odd integer as 2k+1. Its square is 4k²+4k+1 = 2(2k²+2k)+1, so it is odd.'],
  ['Algebra','Prove that 1+3+5+···+(2n−1)=n² for every positive integer n.','Base n=1 holds. If the sum through n is n², adding 2n+1 yields (n+1)². Induction completes the proof.'],
  ['Number Theory','Prove that the product of any three consecutive integers is divisible by 6.','Among three consecutive integers one is a multiple of 3; at least one is even. Their product has factors 2 and 3.'],
  ['Combinatorics','Show that among any 13 people, two were born in the same calendar month.','There are 12 months. Putting 13 people into 12 month categories forces a shared category by the pigeonhole principle.'],
  ['Geometry','Explain why the angles of a triangle sum to 180 degrees in Euclidean geometry.','Draw a line through one vertex parallel to the opposite side. Alternate interior angles reproduce the two other angles along a straight line.'],
  ['Algebra','Prove that a²−b²=(a−b)(a+b).','Expand the product: a²+ab−ab−b²=a²−b².'],
  ['Number Theory','Prove that if an integer is divisible by 4, then it is even.','Let n=4k for some integer k. Then n=2(2k), which is even.'],
  ['Combinatorics','How many ways can three distinct books be ordered? Justify the count.','There are 3 choices for the first position, 2 for the second, and 1 for the last: 3×2×1=6.'],
  ['Algebra','Prove that the sum of two even integers is even.','Write them as 2a and 2b. Their sum is 2(a+b), an even integer.'],
  ['Geometry','Prove that the diagonals of a rectangle are equal in length.','Apply the Pythagorean theorem to each diagonal: both have squared length width²+height².'],
  ['Number Theory','Prove that if n² is even, then n is even.','Use the contrapositive: if n is odd, n=2k+1, and n²=2(2k²+2k)+1 is odd.'],
  ['Algebra','Prove that (a+b)²−(a−b)²=4ab.','Expand: (a²+2ab+b²)−(a²−2ab+b²)=4ab.'],
  ['Algebra','Prove that 1+2+···+n=n(n+1)/2 for every positive n.','Use induction: the formula holds at n=1; add n+1 to n(n+1)/2 and simplify to (n+1)(n+2)/2.'],
  ['Number Theory','Prove that every prime greater than 2 is odd.','An even integer greater than 2 is divisible by 2 and itself, so cannot be prime.'],
  ['Combinatorics','Prove that a complete graph on n vertices has n(n−1)/2 edges.','Each vertex joins n−1 others, counting each edge twice; divide n(n−1) by 2.'],
  ['Algebra','Prove that 2^n ≥ n+1 for every nonnegative integer n.','Induction: true for n=0. If 2^n≥n+1, then 2^(n+1)≥2n+2≥n+2.'],
  ['Number Theory','Prove that if a number is divisible by 9, the sum of its decimal digits is divisible by 9.','Each power of 10 is congruent to 1 modulo 9, so the number is congruent to the sum of its digits modulo 9.'],
  ['Geometry','Prove that the area of a parallelogram equals base times perpendicular height.','Cut the triangular portion at one side and move it to the other to form a rectangle of the same base and height.'],
  ['Algebra','Prove that the arithmetic mean of two nonnegative real numbers is at least their geometric mean.','Since (√a−√b)²≥0, a+b≥2√ab; divide by 2.'],
  ['Number Theory','Show that n(n+1) is even for every integer n.','Consecutive integers have opposite parity; one is even, so their product is even.']
 ];
 for(const id of ['imo','imc'])for(let i=0;i<proofs.length;i++){const [subject,q,why]=proofs[i];bank[id].push({subject,q,why,type:'proof'})}
 return bank;
})();
// Twelve grade-specific preparation banks. Grades 1–2 are preparatory only;
// Kangaroo Mawhiba registration currently begins at Grade 3.
const KANGAROO_GRADES=(()=>{
 const pools={};const source=CONTEST_BANK.kangaroo;
 function choice(subject,q,value,why,distractors){const options=[...new Set([String(value),...distractors.map(String)])];for(let i=1;options.length<4;i++){const extra=typeof value==='number'?String(value+i+3):'Other '+i;if(!options.includes(extra))options.push(extra)}return {subject,q,options:options.slice(0,4),answer:0,why,type:'choice'}}
 for(let grade=1;grade<=12;grade++){
  if(grade<=2){const pool=[];for(let n=1;n<=15;n++){
   const a=n+grade+2,b=n%4+2,k=n%3+2,add=(subject,q,v,why,wrong)=>pool.push(choice(subject,q,v,why,wrong));
   add('Counting',`Lina has ${a} counters and receives ${b} more. After giving away 1, how many are left?`,a+b-1,'Add the gift, then subtract 1.',[a+b,a+b+1,a-1]);
   add('Patterns',`Tiles repeat red, blue, blue. What color is tile ${3*n+1}?`,'red','Position ${3*n+1} begins a new group of three.',['blue','green','yellow']);
   add('Logic',`There are ${a} red and ${b} blue blocks. How many blocks altogether?`,a+b,'Count both colors.',[a,b,a+b+1]);
   add('Ordering',`A line has ${a} children. One child is first and one is last. How many stand between them?`,a-2,'Exclude the two ends.',[a-1,a,a+1]);
   add('Shapes',`A square has 4 corners. If ${k} squares are drawn separately, how many corners in all?`,4*k,'Each separate square contributes 4 corners.',[4+k,2*k,4*k+1]);
   add('Time',`A game starts at ${8+b}:00 and lasts 1 hour. When does it finish?`,9+b,'Move the hour hand forward once.',[8+b,10+b,b]);
   add('Money',`A toy costs ${a} coins. Sara has ${a+b} coins. How many coins remain after buying it?`,b,'Subtract the cost from the amount held.',[a,a+b,b+1]);
   add('Pairs',`There are ${k} pairs of shoes. How many individual shoes are there?`,2*k,'Each pair has 2 shoes.',[k,k+2,2*k+1]);
   add('Gaps',`${a} fence posts stand in one straight row. How many gaps are between neighbors?`,a-1,'A row has one fewer gap than posts.',[a,a+1,a-2]);
   add('Equal groups',`${k} boxes contain ${b} pencils each. How many pencils altogether?`,k*b,'Multiply boxes by pencils in each box.',[k+b,k*b+b,k*b-1]);
   add('Sharing',`${2*a} sweets are shared by 2 friends equally. How many does each receive?`,a,'Divide the total into two equal groups.',[2*a,a+1,a-1]);
   add('Comparison',`A basket has ${a+b} apples and ${a} oranges. How many more apples?`,b,'Subtract oranges from apples.',[a,a+b,b+1]);
   add('Pattern steps',`The pattern is ${a}, ${a+2}, ${a+4}, ... What comes next?`,a+6,'Add 2 each time.',[a+5,a+8,a+4]);
   add('Perimeter',`A triangle has side lengths ${k}, ${k+1}, ${k+2} units. What is its perimeter?`,3*k+3,'Add all three side lengths.',[k+3,3*k,3*k+4]);
   add('Spatial reasoning',`A cube has 6 faces; ${k} faces are painted. How many are unpainted?`,6-k,'Subtract the painted faces from 6.',[k,6,6+k]);
   add('Number sense',`Start at ${a} and count forward ${b} steps. Where do you land?`,a+b,'Move forward by ${b}.',[a-b,a+b+1,b]);
   add('Data',`A chart shows ${a} visits on Monday and ${a+b} on Tuesday. How many more visits on Tuesday?`,b,'Subtract Monday from Tuesday.',[a,a+b,b+2]);
   add('Symmetry',`A butterfly has 2 matching wings. How many wings do ${k} butterflies have?`,2*k,'Multiply butterflies by 2.',[k,k+2,2*k+2]);
   add('Calendar',`Today is Monday. What day is it ${k} days later?`,['','', 'Wednesday','Thursday','Friday'][k],'Count one day forward per step.',['Monday','Tuesday','Sunday']);
   add('Measurement',`A strip is ${a+b} cm long and a piece of ${a} cm is cut away. What length is left?`,b,'Subtract the cut piece.',[a,a+b,b+1]);
   add('Odd and even',`Which of these numbers is even?`,2*(n+2),'Even numbers are divisible by 2.',[2*(n+2)+1,2*(n+2)+3,2*(n+2)-1]);
   add('Rows',`${k} rows of children have ${b} children in each row. One child leaves. How many remain?`,k*b-1,'Multiply then subtract one.',[k*b,k+b,k*b+1]);
   add('Capacity',`A small jug holds ${b} cups. How many cups fill ${k} identical jugs?`,b*k,'Multiply capacity by the number of jugs.',[b+k,b*k+1,b]);
   add('Sequence',`The first two numbers are ${a} and ${a+1}. If each next number is one larger, what is the fourth?`,a+3,'Continue by adding one twice.',[a+2,a+4,a+1]);
  }pools[grade]=pool;continue}
  const families=grade<=4?[0,2,4,5,6,9,10,12,13,14,15,16,17,18,19,20,21,22,23,24,25]:grade<=6?[0,2,3,4,5,6,7,9,10,12,13,14,15,16,17,18,19,20,21,22,23,24,25]:[0,1,3,4,5,6,7,8,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25];
  pools[grade]=source.filter((q,i)=>families.includes(i%26));
 }
 return pools;
})();
