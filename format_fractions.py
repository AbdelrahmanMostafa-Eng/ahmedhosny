"""Render numeric fractions as vertical numerator/bar/denominator on lesson pages."""
from pathlib import Path
import re
root=Path(__file__).parent
fraction_css='''.math-fraction{display:inline-flex;vertical-align:middle;flex-direction:column;align-items:center;justify-content:center;line-height:1.04;margin:0 .12em;font-variant-numeric:lining-nums}.math-fraction>span:first-child{border-bottom:2px solid currentColor;padding:0 .22em .08em}.math-fraction>span:last-child{padding:.08em .22em 0}'''
pattern=re.compile(r'(?<![\w/])(\d{1,3})/(\d{1,3})(?![\w/])')
tokens=re.compile(r'(<script\b[^>]*>.*?</script>|<style\b[^>]*>.*?</style>|<[^>]+>)',re.I|re.S)
count=0
for folder in ('books','american-lessons','explanations','worksheets','exams','generators','activities','american-worksheets','american-exams'):
 for path in (root/folder).glob('*.html'):
  s=path.read_text()
  if not pattern.search(s):continue
  parts=tokens.split(s)
  changed=False
  for i,part in enumerate(parts):
   if i%2==0 and pattern.search(part):
    parts[i]=pattern.sub(lambda m:f'<span class="math-fraction"><span>{m[1]}</span><span>{m[2]}</span></span>',part)
    changed=True
  if not changed:continue
  s=''.join(parts)
  if folder in ('books','american-lessons') and 'math-fraction{display' not in s:
   s=s.replace('</style>',fraction_css+'</style>',1)
  path.write_text(s);count+=1
if 'math-fraction{display' not in (root/'lesson-polish.css').read_text():
 with (root/'lesson-polish.css').open('a') as f:f.write('\n'+fraction_css+'\n')
print('Fraction-formatted pages:',count)
