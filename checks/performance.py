"""Three cold mobile Lighthouse runs per route; preserve the demo indexing policy."""
import json
import os
import statistics
import subprocess
from pathlib import Path

origin=os.environ.get('MSK_AUDIT_ORIGIN','http://127.0.0.1:4174/coffee-lux-demo/').rstrip('/')+'/'
output=Path(os.environ.get('MSK_PERFORMANCE_OUTPUT','output/playwright/performance'))
output.mkdir(parents=True,exist_ok=True)
chrome=os.environ.get('MSK_BROWSER_PATH')or os.environ.get('CHROME_PATH')
if not chrome:
    cache=Path.home()/'.cache/ms-playwright'
    for folder in sorted(cache.glob('chromium-*'),key=lambda p:int(p.name.split('-')[-1]),reverse=True):
        chrome=next((str(folder/f)for f in ['chrome-linux64/chrome','chrome-linux/chrome']if(folder/f).exists()),None)
        if chrome:break
if not chrome:raise SystemExit('Set MSK_BROWSER_PATH to a Playwright Chromium executable.')
routes=['','partneram','kofemashina','oborudovanie','servis','kontakty','kofemolka','filtr-dlya-vody','cookies','politika-konfidencialnosti','soglasie-na-obrabotku-personalnyh-dannyh','pravovaya-informatsiya','404.html']
results=[]
for route in routes:
    trials=[]
    for run in range(1,4):
        target=output/f'{route or "home"}-{run}.json'
        url=origin+route+('/'if route and not route.endswith('.html')else'')
        command=['npx','--yes','lighthouse@13.9.0',url,'--chrome-flags=--headless --no-sandbox','--output=json','--output-path='+str(target),'--quiet']
        subprocess.run(command,env={**os.environ,'CHROME_PATH':chrome},capture_output=True,text=True,check=True)
        report=json.loads(target.read_text());audits=report['audits'];a11y={ref['id']for ref in report['categories']['accessibility']['auditRefs']}
        trials.append({'scores':{key:value['score']for key,value in report['categories'].items()},'LCPms':audits['largest-contentful-paint']['numericValue'],'CLS':audits['cumulative-layout-shift']['numericValue'],'TBTms':audits['total-blocking-time']['numericValue'],'a11yFailures':[{'id':key,'title':value['title'],'details':value.get('details')}for key,value in audits.items()if key in a11y and value.get('score')==0]})
    result={'route':route or'home','trials':trials,'medianScores':{key:statistics.median(trial['scores'][key]for trial in trials)for key in trials[0]['scores']},**{key:statistics.median(trial[key]for trial in trials)for key in ['LCPms','CLS','TBTms']}}
    result['pass']=result['LCPms']<=2500 and result['CLS']<=.1 and all(not trial['a11yFailures']for trial in trials)
    results.append(result);(output/'summary.json').write_text(json.dumps(results,ensure_ascii=False,indent=2)+'\n')
    print({key:value for key,value in result.items()if key!='trials'},flush=True)
if not all(result['pass']for result in results):raise SystemExit(1)
print('All 13 route medians meet LCP/CLS targets; field INP was not measured.')
