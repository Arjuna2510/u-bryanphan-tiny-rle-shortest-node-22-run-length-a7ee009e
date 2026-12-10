f=require('fs'),e=process.env,i=e.MAKEFUN_INPUT_DIR||'/input',o=e.MAKEFUN_OUTPUT_DIR||'/output',n=f.readdirSync(i)[0],s=''+f.readFileSync(i+'/'+n)
f.writeFileSync(o+'/'+n.replace(/in$/,'out'),s.slice(s.indexOf('\n')+1).replace(/(.)\1*/g,(m,c)=>m.length+c))
