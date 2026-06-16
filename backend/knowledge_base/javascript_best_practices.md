# JavaScript Best Practices

## Use const and let Instead of var
Prefer const for values that won't be reassigned, let otherwise. Never use var.

BAD:
var x = 5;

GOOD:
const MAX_SIZE = 100;
let counter = 0;

## Use Strict Equality
Always use === and !== instead of == and !=.

## Handle Promises and Async/Await
Always handle promise rejections. Use async/await for cleaner code.

BAD:
fetch(url).then(res => res.json()).then(data => console.log(data))

GOOD:
async function fetchData(url) {
    try {
        const res = await fetch(url);
        const data = await res.json();
        return data;
    } catch (error) {
        console.error('Fetch failed:', error);
        throw error;
    }
}

## Avoid Mutating Function Parameters
Don't mutate objects passed as function parameters.

## Use Destructuring
Use destructuring for cleaner code.

GOOD:
const { name, age } = user;
const [first, ...rest] = array;

## Error Handling
Always handle errors in async functions and promise chains.

## Avoid Global Variables
Use modules and closures to avoid polluting global scope.

## Use Template Literals
Use template literals instead of string concatenation.

BAD:
const message = 'Hello, ' + name + '!';

GOOD:
const message = `Hello, ${name}!`;
