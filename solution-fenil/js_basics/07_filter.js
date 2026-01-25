const obj1={ a: 20, b: 60, c: 40, d: 90 }

const res={}

for(let key in obj1){
    if(obj1[key]>50){
        res[key]=obj1[key]
    }
}

console.log(res);

