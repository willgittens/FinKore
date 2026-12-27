// SPDX-License-Identifier: MPL-2.0
/**
 * Serves the existing public Learn tree on loopback for local review. This
 * developer tool reads assets without changing them, writes nothing, and does
 * not define or execute financial behavior or perform remote publication.
 */
import {createServer} from 'node:http'
import {createReadStream} from 'node:fs'
import {readFile,stat,realpath} from 'node:fs/promises'
import {pipeline} from 'node:stream/promises'
import {resolve,relative,extname} from 'node:path'
import {pathToFileURL} from 'node:url'
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.mp4':'video/mp4'}
// Serve a single byte range for native playback and seeking. Ignore unknown
// units and multipart requests, returning the full representation instead.
async function serveVideo(req,res,path,file,url) {
 const size=file.size,etag='"'+size+'-'+file.mtimeMs+'"'
 const headers={
  'Content-Type':types['.mp4'],'X-Content-Type-Options':'nosniff',
  'Accept-Ranges':'bytes','ETag':etag,'Last-Modified':file.mtime.toUTCString(),
  'Cache-Control':/^[a-f0-9]{12}$/.test(url.searchParams.get('v'))?'private, max-age=3600':'no-cache'
 }
 if(req.headers['if-none-match']===etag){
  res.writeHead(304,headers);res.end();return
 }
 const validator=req.headers['if-range']
 const range=req.method==='GET' && (!validator||validator===etag||validator===headers['Last-Modified'])
  && /^bytes=(\d*)-(\d*)$/i.exec(req.headers.range)
 let start=0,end=size-1,status=200
 if(range&&(range[1]||range[2])){
  start=range[1]?Number(range[1]):Math.max(0,size-Number(range[2]))
  if(range[1]&&range[2])end=Math.min(end,Number(range[2]))
  if(start>end){
   res.writeHead(416,{...headers,'Content-Range':'bytes */'+size,'Content-Length':0})
   res.end();return
  }
  status=206
  headers['Content-Range']=`bytes ${start}-${end}/${size}`
 }
 res.writeHead(status,{...headers,'Content-Length':end-start+1})
 if(req.method==='HEAD'||!size){res.end();return}
 await pipeline(createReadStream(path,{start,end}),res)
}

export function previewServer(directory){return createServer(async(req,res)=>{
 try{
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return}
  const url=new URL(req.url,'http://127.0.0.1')
  const base=await realpath(directory),name=decodeURIComponent(url.pathname),target=await realpath(resolve(base,'.'+name+(name.endsWith('/')?'index.html':''))),rel=relative(base,target)
  if(rel==='..'||rel.startsWith('../')||rel.startsWith('/')){res.writeHead(404);res.end();return}
  const file=await stat(target)
  if(!file.isFile()){res.writeHead(404);res.end();return}
  if(extname(target)==='.mp4')return await serveVideo(req,res,target,file,url)
  const data=await readFile(target);res.writeHead(200,{'Content-Type':types[extname(target)]??'application/octet-stream','Content-Length':data.length,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(req.method==='HEAD'?undefined:data)
 }catch{if(res.headersSent){res.destroy();return}res.writeHead(404);res.end('Not found')}
})}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){const port=Number(process.env.FINKORE_PREVIEW_PORT??8765);if(!Number.isInteger(port)||port<1024||port>65535)throw new Error('Invalid local preview port');previewServer(resolve('learn')).listen(port,'127.0.0.1',()=>console.log(`FinKore local review: http://127.0.0.1:${port}/`))}
