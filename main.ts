f=require('fs'),a='/input/',i=f.readdirSync(a)+'',
f.writeFileSync('/output/'+i.slice(0,-2)+'out',(f.readFileSync(a+i)+'').replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))