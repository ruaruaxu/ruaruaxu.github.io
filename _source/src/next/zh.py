# The Chinese characters of the page as two small files of Source Han Serif (SIL Open Font License), so that names look the same on every device.
# Run it from _source after adding a name:  python src/next/zh.py <folder with SourceHanSerifCN-Regular.otf and SourceHanSerifCN-Bold.otf>
import re,sys
from fontTools import subset
from fontTools.ttLib import TTFont
page=open('../index.html',encoding='utf-8').read()
text=''.join(sorted(set(re.findall('[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]',page))))
for w in('Regular','Bold'):
    f=TTFont(f'{sys.argv[1]}/SourceHanSerifCN-{w}.otf'); o=subset.Options(); o.layout_features=[]; o.hinting=False; o.name_IDs=[0,13,14]; o.flavor='woff2'; o.desubroutinize=True; o.notdef_outline=False
    s=subset.Subsetter(o); s.populate(text=text); s.subset(f); f.flavor='woff2'; f.save(f'../assets/pacific/zh-{w.lower()}.woff2')
    lost=[c for c in text if ord(c) not in f.getBestCmap()]; print(w,len(text),'characters; not in the font:',''.join(lost) or 'none')
