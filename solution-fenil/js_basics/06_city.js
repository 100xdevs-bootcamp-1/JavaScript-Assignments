const arr=[
  { name: "A", city: "Delhi" },
  { name: "B", city: "Mumbai" },
  { name: "C", city: "Delhi" }
]

const res={}

for (let item of arr) {
        const city = item.city
        if (!res[city]) {
            res[city] = []
        }
        res[city].push(item.name)

}

console.log(res);
