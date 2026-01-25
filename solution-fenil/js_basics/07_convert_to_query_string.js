// Function to convert an object to a query string
function toQueryString(obj) {
  return Object.keys(obj)
    .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(obj[key])}`)
    .join('&');
}

// Example usage
const input = { name: "Alice", age: 25 };
console.log(toQueryString(input)); // Output: "name=Alice&age=25"