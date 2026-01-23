const map1 ={ food: [10, 20, 30], travel: [5, 15], bills: [40, 60] }
const res={}

for (let key in map1) {
    res[key] = map1[key].reduce((a, b) => a + b, 0)
}

console.log(res); 

