from pathlib import Path
from html.parser import HTMLParser
class Meta(HTMLParser):
 def __init__(self): super().__init__();self.title='';self.canonical=None;self.description=None;self.robots=None;self.in_title=False
 def handle_starttag(self,tag,attrs):
  d=dict(attrs)
  if tag=='title':self.in_title=True
  if tag=='link' and d.get('rel')=='canonical':self.canonical=d.get('href')
  if tag=='meta' and d.get('name')=='description':self.description=d.get('content')
  if tag=='meta' and d.get('name')=='robots':self.robots=d.get('content')
 def handle_endtag(self,tag):
  if tag=='title':self.in_title=False
 def handle_data(self,data):
  if self.in_title:self.title+=data
paths=[Path('out/index.html')]+sorted(Path('out/projects').glob('*.html'))
for p in paths:
 m=Meta();m.feed(p.read_text(encoding='utf8'))
 assert m.canonical and m.description and m.title,(p,m.__dict__)
 assert m.canonical=='https://jashh.me' or m.canonical.startswith('https://jashh.me/'),(p,m.canonical)
 print(p.name,m.canonical,m.robots or 'inherit')
assert len(paths)==9,len(paths)
assert 'Sitemap: https://jashh.me/sitemap.xml' in Path('out/robots.txt').read_text()
assert Path('out/sitemap.xml').read_text().count('<loc>')==9
print('SEO checks passed: 9 canonical pages, sitemap, robots')
