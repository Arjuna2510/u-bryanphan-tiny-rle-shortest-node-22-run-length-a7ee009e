F=require('fs'),n=F.readdirSync('/input')[0]
F.writeFileSync('/output/'+n.slice(0,-2)+'out',(''+F.readFileSync('/input/'+n)).replace(/^\d+\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))