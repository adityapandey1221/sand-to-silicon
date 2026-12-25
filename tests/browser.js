import {chromium} from 'playwright'
import {existsSync} from 'node:fs'
export const origin=process.env.ORIGIN||'http://localhost:3000'
const chromePath=process.env.CHROMIUM||['/usr/bin/chromium','/usr/bin/google-chrome'].find(p=>existsSync(p))
export async function browser(){
 return chromium.launch({executablePath:chromePath,args:['--enable-unsafe-swiftshader','--disable-dev-shm-usage']})
}
export function observe(page){
 const errors=[]
 page.on('pageerror',err=>{console.error(err);errors.push(err.message)})
 page.on('console',msg=>{if(msg.type()==='error'){errors.push(msg.text());console.error(msg.text())}})
 return errors
}
