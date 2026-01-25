const obj = { x: [1,2,3], y: [2,3,4], z: [4,5] };
let res = [];

for (let arr of Object.values(obj)) {
  for (let v of arr) {
    if (!res.includes(v)) res.push(v);
  }
}

console.log(res); // [1,2,3,4,5]
