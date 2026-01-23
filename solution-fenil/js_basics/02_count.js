const arr=["apple", "banana", "apple", "orange", "banana", "apple"]
const res={}

for (let item of arr) {
    if (res[item]) {
        res[item] += 1
    } else {
        res[item] = 1
    }
}

console.log(res);