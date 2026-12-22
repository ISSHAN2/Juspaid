import {build,context} from 'esbuild'
import {cpSync,rmSync} from 'node:fs'
rmSync('dist',{recursive:true,force:true})
cpSync('public','dist',{recursive:true})
const options={loader:{'.woff2':'file'},external:['/nav.png'],entryPoints:['src/main.jsx'],bundle:true,format:'esm',outfile:'dist/main.js',minify:true,define:{'process.env.NODE_ENV':'"production"'}}
if(process.argv.includes('--serve')){
 const dev=await context(options)
 await dev.watch()
 await dev.serve({host:'127.0.0.1',servedir:'dist',port:4173})
 console.log('Juspaid · http://localhost:4173')
}else await build(options)
