import re,sys,shutil,os
src=open('/home/user/shougayi/index.html',encoding='utf-8').read()
s=src
# 1) 主色換成冊子色：螢光綠→燙金、橘→蠟封紅、粉紫→淡金
for a,b in [('#d8ff3d','#ecc97f'),('#D8FF3D','#ecc97f'),('0xd8ff3d','0xecc97f'),('#b8f53a','#d9b26a'),('#f4ffd0','#f6ebcf'),('216,255,61','236,201,127'),
            ('#ff6b2c','#b3362f'),('#ff7ad9','#c98a5a')]:
    s=s.replace(a,b)
s=s.replace('--bg:light-dark(#faf7f2,#121212)','--bg:light-dark(#f4ecd8,#121212)').replace('--ink:light-dark(#1d1d1f,#f4f1ec)','--ink:light-dark(#3a2a1e,#f4f1ec)')
s=s.replace('--mute:light-dark(#86817a,#9a958e)','--mute:light-dark(#8a6f58,#9a958e)').replace('--line:light-dark(#ebe5dc,#2a2a2a)','--line:light-dark(#dccaa6,#2a2a2a)').replace('--soft:light-dark(#f1ece4,#1e1e1e)','--soft:light-dark(#ebdfc4,#1e1e1e)')
s=s.replace('--dark:#1d1d1f;--acc:#1d1d1f','--dark:#3a2a1e;--acc:#3a2a1e').replace('--pop:#ff8a5c;--cur:#ffd6c2','--pop:#b3362f;--cur:#f3d9b0')
# 2) book class
n=s.count("document.documentElement.classList.add('pop')")
s=s.replace("document.documentElement.classList.add('pop')","document.documentElement.classList.add('pop','book')")
assert n>=1,n
# 3) 黑框、黑色偏移影 → 紙張柔影
def soft(css):
    css=re.sub(r'(?<![\w-])-?\d+(?:\.\d+)?px -?\d+(?:\.\d+)?px 0(?: -?\d+(?:\.\d+)?px)? (?:#111214|#111|#1d1d1f|#b3362f|#c98a5a|#ecc97f)\b','0 3px 8px rgba(80,50,20,.18)',css)
    css=re.sub(r'inset 0 0 0 (?:2|2\.5|3)px (?:#111214|#111)\b','inset 0 0 0 1.5px #b59c80',css)
    css=re.sub(r'border:(?:2|2\.5|3)px solid (?:#111214|#111)\b','border:1.5px solid #b59c80',css)
    css=re.sub(r'border-(top|bottom|left|right):(?:2|2\.5|3)px solid (?:#111214|#111)\b',r'border-\1:1.5px solid #b59c80',css)
    css=re.sub(r'(?:2|2\.5|3)px dashed (?:#111214|#111)\b','2px dashed #b59c80',css)
    css=css.replace('#111214','#3a2a1e')
    return css
s=re.sub(r'(<style[^>]*>)(.*?)(</style>)',lambda m:m.group(1)+soft(m.group(2))+m.group(3),s,flags=re.S)
# 4) 字體
font='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@600;900&family=Noto+Serif+SC:wght@600;900&family=LXGW+WenKai+TC:wght@400;700&display=swap">\n'
css=open('book.css',encoding='utf-8').read().replace('"Noto Serif TC"','"Noto Serif TC","Noto Serif SC"')
s=s.replace('<meta name="theme-color" content="#ffffff">','<meta name="theme-color" content="#f4ecd8">')
js=open('book.js',encoding='utf-8').read()
PROD='--prod' in sys.argv
if not PROD: s=s.replace('</title>','</title>\n<meta name="claude:search" content="收尬意的收藏冊試看版：整個收藏 App 做成一本皮革封面的收藏冊，系列是右側彩色分頁標籤，收藏用相角貼在米色紙頁上，有翻頁聲音。可以新增收藏、看 3D、AR。">',1)
i=s.rindex('</head>'); s=s[:i]+font+'<style id="bookCss">\n'+css+'\n</style>\n'+s[i:]
# 5) book.js 放進主程式 module 結尾（才拿得到 series/items）
mi=s.index('<script type="module">'); me=s.index('</script>',mi)
s=s[:me]+'\n;/* ===== 收藏冊介面 ===== */\n'+js+'\n'+s[me:]
if PROD: s=re.sub(r"const APP_VER='[^']*'","const APP_VER='2026.12.17-r163'",s)
open([a for a in sys.argv[1:] if not a.startswith('--')][0] if [a for a in sys.argv[1:] if not a.startswith('--')] else 'out/index.html','w',encoding='utf-8').write(s)
print(len(s))
