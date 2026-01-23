const mp= { a: "x", b: "y", c: "z" }
const res={}

for (let key in mp) {
    const value = mp[key]
    res[value] = key
}      

console.log(res);