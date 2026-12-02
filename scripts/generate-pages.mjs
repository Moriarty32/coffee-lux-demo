import './extra-reference.mjs';
import { readFile, writeFile } from 'node:fs/promises';
const imageMeta = JSON.parse(await readFile(new URL('../data/demo-images.json',import.meta.url),'utf8'));
const pages = [
 ['home-demo.html','index.html',false],
 ['machine-demo.html','kofemashina/index.html',true],
 ['production-demo.html','proizvodstvo/index.html',true],
 ['service-demo.html','servis/index.html',false],
 ['partners-demo.html','partneram/index.html',false],
 ['contacts-demo.html','kontakty/index.html',false],
];
for(const [template,output,nested] of pages){
 let html=await readFile(new URL(`../templates/${template}`,import.meta.url),'utf8');
 if(nested){
  html=html.replaceAll('href="./','href="../').replaceAll('src="./','src="../').replaceAll('srcset="./','srcset="../').replaceAll(', ./images/',', ../images/');
  html=html.replace(/(href|src)="((?:home|machine-demo|production-demo)\.(?:css|js))"/g,'$1="../$2"');
 }
 html=html.replace(/<img\b[^>]*>/g,tag=>{
  const match=tag.match(/src="([^" ]*\/images\/([^"/]+))"/);
  if(!match||!imageMeta[match[2]])return tag;
  const info=imageMeta[match[2]],base=match[1].slice(0,match[1].lastIndexOf('/')+1);
  tag=tag.replace(/ width="[^"]*"/,'').replace(/ height="[^"]*"/,'');
  if(info.small&&!tag.includes('srcset='))tag=tag.replace('>',' srcset="'+base+match[2].replace('.webp','-720.webp')+' 720w, '+match[1]+' '+info.width+'w" sizes="(max-width: 850px) 90vw, 65vw">');
  return tag.replace('>',' width="'+info.width+'" height="'+info.height+'">');
 });
 await writeFile(new URL(`../${output}`,import.meta.url),html);
}
console.log('Generated six reference pages at their canonical routes.');
