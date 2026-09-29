"""Additional original study topics for Egyptian grade guides; not a publisher TOC."""
EXTRAS={
'early':[
['Reading numbers to 100|قراءة الأعداد حتى 100','Building numbers with blocks|تكوين الأعداد بالمكعبات','Ordering numbers|ترتيب الأعداد'],
['Commutative addition|خاصية الإبدال في الجمع','Adding three numbers|جمع ثلاثة أعداد','Estimating a sum|تقدير ناتج الجمع'],
['Comparing by subtraction|المقارنة باستخدام الطرح','Missing number in subtraction|العدد المجهول في الطرح','Checking subtraction|التحقق من الطرح'],
['Skip counting|العدّ القفزي','Two times table|جدول ضرب 2','Sharing equally|التوزيع بالتساوي'],
['Measuring in centimeters|القياس بالسنتيمتر','Reading a clock|قراءة الساعة','Comparing masses|مقارنة الكتل'],
['Sorting shapes|تصنيف الأشكال','Patterns with shapes|أنماط الأشكال','Reading a simple chart|قراءة رسم بياني بسيط']],
'upper':[
['Expanded form|الصيغة التحليلية','Comparing large numbers|مقارنة الأعداد الكبيرة','Prime and composite numbers|الأعداد الأولية والمركبة'],
['Multiplication by two digits|الضرب في عدد من رقمين','Division with remainders|القسمة مع باقٍ','Multi-step word problems|المسائل الكلامية متعددة الخطوات'],
['Comparing fractions|مقارنة الكسور','Subtracting fractions|طرح الكسور','Fraction of a set|كسر مجموعة'],
['Comparing decimals|مقارنة الأعداد العشرية','Adding decimals|جمع الأعداد العشرية','Converting fractions and decimals|التحويل بين الكسور والعشريات'],
['Types of angles|أنواع الزوايا','Area of a triangle|مساحة المثلث','Volume of a rectangular prism|حجم متوازي المستطيلات'],
['Line plots|التمثيل بالنقاط','Interpreting tables|تفسير الجداول','Choosing a suitable graph|اختيار الرسم المناسب']],
'middle':[
['Absolute value|القيمة المطلقة','Operations with rational numbers|عمليات الأعداد النسبية','Square roots|الجذور التربيعية'],
['Distributive property|خاصية التوزيع','Two-step equations|معادلات من خطوتين','Graphing inequalities|تمثيل المتباينات'],
['Scale factors|عوامل القياس','Solving proportions|حل التناسب','Discount and tax|الخصم والضريبة'],
['Tables of functions|جداول الدوال','Slope from two points|الميل من نقطتين','Intercepts|المقاطع'],
['Congruent triangles|المثلثات المتطابقة','Area of composite shapes|مساحة الأشكال المركبة','Transformations|التحويلات الهندسية'],
['Mean and median|المتوسط والوسيط','Compound events|الحوادث المركبة','Comparing data sets|مقارنة مجموعات البيانات']],
'secondary':[
['Completing the square|إكمال المربع','Quadratic formula|القانون العام للمعادلة التربيعية','Polynomial division|قسمة كثيرات الحدود'],
['Domain and range|المجال والمدى','Exponential functions|الدوال الأسية','Combining functions|تركيب الدوال'],
['Similarity and proof|التشابه والبرهان','Trigonometric ratios|النسب المثلثية','Sine and cosine rules|قاعدتا الجيب وجيب التمام'],
['Simplifying radicals|تبسيط الجذور','Logarithm laws|قوانين اللوغاريتمات','Exponential equations|المعادلات الأسية'],
['Arithmetic sequences|المتتابعات الحسابية','Geometric sequences|المتتابعات الهندسية','Introduction to derivatives|مدخل إلى المشتقات'],
['Permutations and combinations|التباديل والتوافيق','Conditional probability|الاحتمال المشروط','Interpreting statistical results|تفسير النتائج الإحصائية']]
}
assert all(len(ch)==3 for chapters in EXTRAS.values() for ch in chapters)
