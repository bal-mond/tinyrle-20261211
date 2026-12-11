f=require('fs'),i=f.readdirSync('/input')+'',s=f.readFileSync('/input/'+i)+''
f.writeFileSync(`/output/${i.slice(0,-2)}out`,s.replace(/\d+\n|(.)\1*/g,(m,c)=>m.length+c||''))