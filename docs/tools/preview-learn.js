// SPDX-License-Identifier: MPL-2.0
/**
 * Serves the existing public Learn tree on loopback for local review. This
 * developer tool reads assets without changing them, writes nothing, and does
 * not define or execute financial behavior or perform remote publication.
 */
import {createServer} from 'node:http'
import {readFile,stat,realpath} from 'node:fs/promises'
import {resolve,relative,extname} from 'node:path'
import {pathToFileURL} from 'node:url'
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.mp4':'video/mp4'}
export function previewServer(directory){return createServer(async(req,res)=>{
 try{
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return}
  const base=await realpath(directory),name=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname),target=await realpath(resolve(base,'.'+name+(name.endsWith('/')?'index.html':''))),rel=relative(base,target)
  if(rel==='..'||rel.startsWith('../')||rel.startsWith('/')||!(await stat(target)).isFile()){res.writeHead(404);res.end();return}
  const data=await readFile(target);res.writeHead(200,{'Content-Type':types[extname(target)]??'application/octet-stream','Content-Length':data.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(req.method==='HEAD'?undefined:data)
 }catch{res.writeHead(404);res.end('Not found')}
})}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){const port=Number(process.env.FINKORE_PREVIEW_PORT??8765);if(!Number.isInteger(port)||port<1024||port>65535)throw new Error('Invalid local preview port');previewServer(resolve('learn')).listen(port,'127.0.0.1',()=>console.log(`FinKore local review: http://127.0.0.1:${port}/`))}
