const input = [1, 2, 3, 4, 5, 6];

const counts = { even: 0, odd: 0 };
for (const num of input) {
  if (num % 2 === 0) {
    counts.even += 1;
  } else {
    counts.odd += 1;
  }
}

console.log(counts);