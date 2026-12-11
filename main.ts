g=require('fs'),j=g.readdirSync('/input')[0]
g.writeFileSync('/output/'+j.replace('.in','.out'),g.readFileSync('/input/'+j,'utf8').replace(/.+\n/,'').replace(/(.)\1*/g,s=>s.length+s[0]))