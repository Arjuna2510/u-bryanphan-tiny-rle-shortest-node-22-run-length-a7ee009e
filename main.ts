f=require('fs')
n=f.readdirSync('/input')[0]
s=''+f.readFileSync('/input/'+n)
f.writeFileSync('/output/'+n.slice(0,-2)+'out',s.replace(/^\d+\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))