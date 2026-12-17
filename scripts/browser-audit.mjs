// Reproducible browser checks without adding a production dependency.
import {execFileSync} from 'node:child_process';
import {existsSync,mkdirSync,readFileSync,readdirSync,writeFileSync} from 'node:fs';
import {homedir} from 'node:os';
import {resolve,join} from 'node:path';

const origin=process.env.MSK_AUDIT_ORIGIN||'http://127.0.0.1:4174/coffee-lux-demo/';
const output=process.env.MSK_AUDIT_OUTPUT||'output/playwright/regression';
const browser=process.env.MSK_BROWSER||'chromium';
const cache=join(homedir(),'.cache/ms-playwright');
let executable=process.env.MSK_BROWSER_PATH;
if(!executable&&existsSync(cache)){
 const directories=readdirSync(cache).filter(v=>v.startsWith(browser+'-')).sort((a,b)=>parseInt(b.split('-').at(-1))-parseInt(a.split('-').at(-1)));
 for(const directory of directories){
  const candidates=browser==='firefox'?['firefox/firefox']:browser==='webkit'?['pw_run.sh']:['chrome-linux64/chrome','chrome-linux/chrome'];
  executable=candidates.map(file=>join(cache,directory,file)).find(existsSync);if(executable)break;
 }
}
mkdirSync(output,{recursive:true});
const config=resolve(output,'browser.json');
writeFileSync(config,JSON.stringify({browser:{browserName:browser,launchOptions:{headless:true,...(browser==='chromium'?{args:['--no-sandbox']}:{ }),...(executable?{executablePath:executable}:{})},contextOptions:{viewport:{width:1440,height:900},reducedMotion:'reduce'}}},null,2));
const session='msk-regression-'+browser;
const cli=['--yes','--package','@playwright/cli@0.1.26','playwright-cli','-s='+session];
const run=args=>{
 try{return execFileSync('npx',[...cli,...args],{encoding:'utf8',stdio:['ignore','pipe','pipe'],maxBuffer:24*1024*1024,timeout:600000});}
 catch(error){writeFileSync(join(output,'command-error.log'),String(error.stdout||'')+'\n'+String(error.stderr||''));throw new Error('Browser command failed; see '+join(output,'command-error.log'));}
};
try{
 run(['open',origin,'--config='+config]);
 for(const name of ['site-browser','site-interactions','site-navigation','site-carousel','site-resilience','site-heroes']){
  const code=readFileSync(new URL('../checks/'+name+'.js',import.meta.url),'utf8').replaceAll('__MSK_ORIGIN__',origin).replaceAll('__MSK_OUTPUT__',output);
  const log=run(['run-code',code]);writeFileSync(join(output,name+'.log'),log);
  if(!log.includes('### Result\n'))throw new Error(name+': browser check did not complete; see '+join(output,name+'.log'));
  const report=JSON.parse(log.split('### Result\n')[1].split('\n###')[0]);writeFileSync(join(output,name+'.json'),JSON.stringify(report,null,2)+'\n');
  const failures=report.checks.filter(check=>!check.pass);
  console.log(`${name}: ${report.checks.length-failures.length}/${report.checks.length} checks passed`);
  if(failures.length){console.error(JSON.stringify(failures,null,2));process.exitCode=1;}
 }
}finally{try{run(['close']);}catch{}}
