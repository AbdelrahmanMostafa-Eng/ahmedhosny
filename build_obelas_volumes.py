"""Build verified OBELAS volume shelves from the publisher's course listings."""
from pathlib import Path
from html import escape

root = Path(__file__).parent
out = root / 'books'
out.mkdir(exist_ok=True)
base = 'https://obelas.com/__l5e/assets-v1/'
data = {
    'global': {
        'source': 'https://obelas.com/programs/mathematics',
        'algebra-1': ('Our Algebra 1 World', [
            'fcda0232-8ed6-465f-8a4e-a953af5a5bba/ALGEBRA1V1.png',
            '8b1c7232-70fb-492d-9880-07509c1df195/ALGEBRA1V2.png',
            '19a0d188-efe5-4684-9316-d81bed560bd3/ALGEBRA1V3.png']),
        'geometry': ('Our Geometry World', [
            '190bcb3c-2790-4d03-8120-2ce1ea4ea200/GEOMETRYV1.png',
            '7e0324cf-81df-4360-b4e3-1ace0a25e18c/GEOMETRYV2.png',
            'de12f3bc-d62b-400e-baca-7de69c6f1780/GEOMETRYV3.png']),
        'algebra-2': ('Our Algebra 2 World', [
            'b3fa6473-1dad-4e73-aa93-b6ecbce53692/ALGEBRA2V1.png',
            'c1336dd0-8991-4ae3-a8d3-2da17db468a6/ALGEBRA2V2.png',
            '4c34cde1-3674-4ef0-a9ae-384b29dc1c66/ALGEBRA2V3.png'])},
    'ksa': {
        'source': 'https://obelas.com/programs/saudi/mathematics',
        'algebra-1': ('Our Algebra 1 World', [
            'eb08551e-5777-4d0c-b95b-83a789d231b8/algebra-1-V1.png',
            '8c9f2b1b-6fe3-43c8-8bdf-75de62ca29ed/algebra-1-V2.png',
            'f9cff012-c7b8-4709-9791-a78f9d2ff96e/algebra-1-V3.png']),
        'geometry': ('Our Geometry World', [
            '55444003-1eec-4294-9641-697964a557c0/math-geometry-V1.png',
            'a7c735d1-0305-4f81-90a3-4ff157a41a62/math-geometry-V2.png',
            'a3146659-a789-4157-9526-8b443ab2271a/math-geometry-V3.png']),
        'algebra-2': ('Our Algebra 2 World', [
            '224fdffb-7068-4f8b-934f-6e8b9fa34266/algebra-2-V1.png',
            '14a2cdbb-ee04-4ba5-8bcc-8d450965620b/algebra-2-V2.png',
            'c8e25df9-5590-4ed7-9dba-77a522094aae/algebra-2-V3.png'])}}

style = '''*{box-sizing:border-box}body{margin:0;background:#f4f8fc;color:#132545;font:16px/1.6 system-ui,Arial,sans-serif}header{padding:19px max(22px,calc((100vw - 1120px)/2));background:#102447}a{color:inherit}header a{color:white;text-decoration:none;font-weight:750}main{max-width:1120px;margin:auto;padding:36px 22px 80px}.hero{border-radius:28px;background:linear-gradient(120deg,#102750,#116d85);padding:32px;color:#fff}.hero small{letter-spacing:.15em;font-weight:850;color:#a9eee0}.hero h1{font-size:clamp(2rem,5vw,3.6rem);line-height:1.1;margin:10px 0}.hero p{max-width:680px;color:#e0f4fc}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin:28px 0}.card{display:block;background:white;border:1px solid #dbe8f3;border-radius:22px;overflow:hidden;text-decoration:none;box-shadow:0 12px 35px #15385b12;transition:transform .2s,box-shadow .2s}.card:hover{transform:translateY(-5px);box-shadow:0 20px 40px #15385b2b}.card img{display:block;width:100%;height:350px;object-fit:contain;background:#eaf2f8;padding:18px}.card div{padding:17px 20px 23px}.card small{color:#087c86;font-weight:850;letter-spacing:.09em}.card h2{margin:4px 0;font-size:1.3rem}.card span{color:#2058a4;font-weight:750}.note{background:#e7f3f5;border-left:4px solid #0d9c97;border-radius:10px;padding:17px 19px;margin:28px 0}.actions{display:flex;gap:12px;flex-wrap:wrap}.actions a{background:#164cba;color:#fff;padding:11px 16px;border-radius:10px;text-decoration:none;font-weight:750}.actions a.secondary{background:#e4edf8;color:#174a86}.volume{display:flex;align-items:center;gap:35px}.volume img{width:min(36%,250px);height:350px;object-fit:contain;flex:none}.volume p{max-width:680px}@media(max-width:700px){.grid{grid-template-columns:repeat(2,minmax(0,1fr))}.card img{height:260px}.volume{display:block}.volume img{width:100%;height:300px}}@media(max-width:460px){.grid{grid-template-columns:1fr}}'''

def page(title, body):
    return f'<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{escape(title)} · ahmedhosni</title><style>{style}</style></head><body><header><a href="/?curriculum=american#seriesSection">← American curriculum</a></header><main>{body}</main></body></html>'

for edition, group in data.items():
    edition_name = 'Saudi edition' if edition == 'ksa' else 'Global edition'
    for course in ('algebra-1', 'geometry', 'algebra-2'):
        title, images = group[course]
        stem = f'obelas-our-{course}-world' + ('-ksa' if edition == 'ksa' else '')
        cards = []
        for n, image in enumerate(images, 1):
            filename = f'{stem}-vol-{n}.html'
            image_url = base + image
            cards.append(f'<a class="card" href="/books/{filename}"><img src="{image_url}" alt="{escape(title)} {edition_name} Volume {n} cover" loading="lazy"><div><small>{edition_name.upper()}</small><h2>Volume {n}</h2><span>Open volume →</span></div></a>')
            body = (f'<section class="hero volume"><img src="{image_url}" alt="{escape(title)} {edition_name} Volume {n} cover">'
                    f'<div><small>OBELAS · {edition_name.upper()}</small><h1>{escape(title)} · Volume {n}</h1>'
                    f'<p>This volume belongs to the {edition_name.lower()} of the three-volume course.</p></div></section>'
                    f'<p class="note">The publisher confirms this volume and its cover. A verified chapter-by-chapter contents list is not publicly available here yet; lessons will be assigned to this volume after its index is confirmed.</p>'
                    f'<div class="actions"><a href="/books/{stem}.html">← All three volumes</a><a class="secondary" href="{group["source"]}" target="_blank" rel="noopener">Publisher course page ↗</a></div>')
            (out / filename).write_text(page(f'{title} Volume {n} · {edition_name}', body))
        body = (f'<section class="hero"><small>AMERICAN CURRICULUM · OBELAS · {edition_name.upper()}</small>'
                f'<h1>{escape(title)}</h1><p>Choose the exact volume used at your school. All three publisher covers are shown below.</p></section>'
                f'<section class="grid">{"".join(cards)}</section>'
                f'<p class="note">These are verified publisher volumes. Chapter lists and lessons are added only when their placement in an edition and volume can be checked.</p>'
                f'<div class="actions"><a class="secondary" href="{group["source"]}" target="_blank" rel="noopener">View official OBELAS series ↗</a></div>')
        (out / f'{stem}.html').write_text(page(f'{title} · {edition_name}', body))

print('Built 6 OBELAS course shelves and 18 volume pages')
