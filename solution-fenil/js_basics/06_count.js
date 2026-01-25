const obj = { name: "alice", city: "delhi" };

for (let k in obj) {
  obj[k] = obj[k][0].toUpperCase() + obj[k].slice(1);
}

console.log(obj);
