const map ={ fruits: ["apple", "banana"], veggies: ["carrot", "pea"] }

const res=[]

for (let key in map) {
    for (let item of map[key]) {
        res.push(item)
    }
}

console.log(res);
