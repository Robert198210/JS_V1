// Task 3: Arrow functions
//
// Rewrite given getUrlHostname function using arrow function syntax.
// Make it as concise as possible.

const URL = 'https://www.example.com/path?query=123#fragment';

function getUrlHostname(url) {
  const hostname = url.split('/')[2];

  return hostname;
}

console.log(getUrlHostname(URL));

// TODO: your code goes here
