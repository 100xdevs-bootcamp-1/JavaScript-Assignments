const input = { a: 1, b: "hello", c: 3 };

const allNumbers = Object.values(input).every(value => typeof value === "number");
console.log(allNumbers);