import json
from pathlib import Path
root=Path(__file__).parent
source=(root/'app-source.js').read_text()
data=json.loads((root/'seed.json').read_text())
(root/'app.js').write_text(source.replace('__EMBEDDED_RESOURCES__',json.dumps(data,ensure_ascii=False,separators=(',',':'))))
print('embedded',len(data),'resources')
