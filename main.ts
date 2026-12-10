f=require('fs'),e=process.env,i=e.MAKEFUN_INPUT_DIR||'/input',o=e.MAKEFUN_OUTPUT_DIR||'/output',n=f.readdirSync(i)[0],s=f.readFileSync(i+'/'+n,'utf8')
f.writeFileSync(o+'/'+n.replace(/in$/,'out'),s.trim().split('\n').slice(1).map(l=>l.replace(/(.)\1*/g,(m,c)=>m.length+c)).join('\n'))
