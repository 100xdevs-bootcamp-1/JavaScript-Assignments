const input = [{ id: 1, name: "A" }, { id: 2, name: "B" }];

const lookup = input.reduce((acc, obj) => {
  acc[obj.id] = obj;
  return acc;
}, {});

console.log(lookup);