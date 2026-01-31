/*
  Write a function `countCharacters` which takes a string as input and returns an object representing the frequency of each character in the string.

  Example:
  - Input: "hello"
  - Output: { h: 1, e: 1, l: 2, o: 1 }

  - Input: "aabbcc"
  - Output: { a: 2, b: 2, c: 2 }

  - Input: ""
  - Output: {}

  Note:
  - The function should count all characters, including spaces and special characters.
  - The function should handle empty strings gracefully.

  Once you've implemented the logic, test your code by running
  - `npm run test-countChar`
*/


function countCharacters(str){
  out = {};
  for(let i=0;i<str.length;i++){
    if(out[str[i]]>=1){
      out[str[i]] = out[str[i]] + 1;
    }
    else{
      out[str[i]] = 1;
    }
  }
  return out;
}
module.exports = countCharacters;