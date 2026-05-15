function whatIsInAName(collection, source) {

  // Get all keys from the source object
  // Example:
  // source = { first: "Romeo", last: "Montague" }
  // keys = ["first", "last"]
  const keys = Object.keys(source);

  // filter() creates a new array
  // It keeps only the objects that match ALL key-value pairs
  return collection.filter(obj => {

    // every() checks if ALL conditions are true
    return keys.every(key => {

      // Check:
      // 1. The object has the key
      // 2. The value matches the source value
      return obj[key] === source[key];
    });
  });
}


// Example collection
const collection = [
  { first: "Romeo", last: "Montague" },
  { first: "Mercutio", last: null },
  { first: "Tybalt", last: "Capulet" }
];

// Source object to match
const source = { last: "Capulet" };

// Call the function
const result = whatIsInAName(collection, source);

console.log(result);

// Output:
// [ { first: "Tybalt", last: "Capulet" } ]