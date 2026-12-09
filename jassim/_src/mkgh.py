h=open('/home/user/jassim/index.html',encoding='utf-8').read()
head='<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><link rel="manifest" href="manifest.json"><link rel="apple-touch-icon" href="icon-180.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="عالم جاسم"><meta name="theme-color" content="#0B1530">\n'
g=h.replace("const ART='https://claude.ai/artifact/Rw2tmazWJkimfDc18jmkGc';","const ART='https://claude.ai/artifact/NQuDW4HqN9t4ggBeqf6X92';")
open('/home/user/jassim/gh.html','w',encoding='utf-8').write(head+g.replace('<header class="site"','</head><body><header class="site"',1)+'</body></html>')
try: open('/tmp/claude-0/-home-user/dbdc17cd-1d4c-5ec4-8a40-298fc848b2ae/scratchpad/srv3/index.html','w',encoding='utf-8').write(head+g.replace('<header class="site"','</head><body><header class="site"',1)+'</body></html>')
except OSError: pass
