/*
  Write a function `reverseInteger` which takes an integer as input and returns the integer with its digits reversed. If the input is negative, the reversed integer should also be negative.

  What is reversing an integer?
  - Reversing an integer means rearranging its digits in the opposite order while maintaining its sign.

  Example:
  - Input: 123
  - Output: 321

  - Input: -456
  - Output: -654

  - Input: 100
  - Output: 1

  - Input: 0
  - Output: 0

  Once you've implemented the logic, test your code by running
  - `npm run test-reverseInteger`
*/

function reverseInteger(num) {
  let numStr = num.toString();
  let isNegative = false;

  if (numStr[0] === '-') {
    isNegative = true;
    numStr = numStr.slice(1);
  }

  let reversedStr = numStr.split('').reverse().join('');
  let reversedNum = parseInt(reversedStr, 10);

  if (isNegative) {
    reversedNum = -reversedNum;
  }

  return reversedNum;
  // Your code here
}

module.exports = reverseInteger;
