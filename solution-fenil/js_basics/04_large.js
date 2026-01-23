const mp1 ={ a: 10, b: 50, c: 20 }



let res=null
let max = -Infinity;

for (const[key,value] of Object.entries(mp1)) {
    if (max < value){
        max = value
        res=key
    }
}

console.log(res);