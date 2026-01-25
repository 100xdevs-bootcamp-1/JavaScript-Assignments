const obj={ A: [80, 90], B: [70, 75, 85] }
let max = -Infinity, ans = "";
for (let k in obj) {
    let avg = obj[k].reduce((s,v)=>s+v,0) / obj[k].length;
    if (avg > max) max = avg, ans = k;
}
console.log(ans);

