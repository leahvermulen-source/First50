"""Produce a dependency-free single HTML demo from the repository sources."""
from pathlib import Path
import re
root=Path(__file__).parent
html=(root/"index.html").read_text()
css=(root/"styles.css").read_text()
core=re.sub(r"^export ", "", (root/"core.js").read_text(), flags=re.M)
app=re.sub(r"^import .*?;\n", "", (root/"app.js").read_text(),count=1)
html=html.replace('<link rel="stylesheet" href="styles.css">', '<style>\n'+css+'\n</style>')
html=html.replace('<script type="module" src="app.js"></script>', '<script type="module">\n'+core+'\n'+app+'\n</script>')
(root.parent/"First_50_Demo.html").write_text(html)
print("Built First_50_Demo.html")
