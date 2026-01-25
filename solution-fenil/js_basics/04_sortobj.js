const obj = { a: 3, b: 1, c: 2 };
let arr = Object.entries(obj);

for (let i = 0; i < arr.length; i++) {
  for (let j = i+1; j < arr.length; j++) {
    if (arr[i][1] > arr[j][1]) {
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
}

console.log(arr);
