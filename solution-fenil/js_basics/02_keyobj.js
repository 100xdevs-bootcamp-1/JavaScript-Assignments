const obj = { name: "Rahul", age: 23, city: "Noida" };
const keys = ["name","city"];

let result = {};
for (let k of keys) {
  result[k] = obj[k];
}

console.log(result);
