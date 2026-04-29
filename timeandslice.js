// 1. Method Name
// trim()

// 2. Definition 
// This method removes extra spaces from the start and end of a string.
// "  hello  " → "hello"
// It does NOT remove spaces in the middle

// 3. Syntax
// string.trim()

// 4. Why We Use This Method
// We use this when:


// Taking input from users (forms, login fields)


// Cleaning unwanted spaces


// Avoiding errors in comparisons


//  Real example:
// User types:
// "  qamar  "
// Without trim()  → login may fail
// With trim() → works correctly

// 5. One Real Code Example
let username = "   qamar   ";
let cleanName = username.trim();
console.log(cleanName);

// 6. Output
// qamar

// 7. Step-by-Step Explanation
// Step 1:
// let username = "   qamar   ";
// String has spaces before and after

// Step 2:
// let cleanName = username.trim();
//  trim() removes:


// spaces at the start


// spaces at the end


//  Result: "qamar"

// Step 3:
// console.log(cleanName);
//  Prints clean text without extra spaces

// 8. Common Beginner Mistake 
// Mistake:
// Thinking it removes ALL spaces
// let text = "hello world";text.trim();
// Output is still:
// "hello world"
//  Because spaces in the middle are NOT removed

// 9. One Small Practice Question 
// Try this:
let message = "   Hello JavaScript   ";
// ➡ Remove extra spaces and print it.
let missing=message.trim()
console.log(missing);


// Method Name

// slice()

// 2. Definition in Easy Words

// slice() is used to cut a part of a string and return it as a new string.

//  Simple: It takes a small piece from a string.

// 3. Syntax
// string.slice(start, end)
// start → where to begin (index)
// end → where to stop (not included)
// 4. Why We Use This Method

// We use slice() when we want to:

// Extract part of a string (like username, domain, etc.)
// Cut text from a specific position
// Work with substrings in real projects (forms, validation, etc.)

// 5. One Real Code Example
let text = "Hello World";
let res = text.slice(0, 5);
console.log(res);
// 6. Output
// Hello


// 7. Step-by-Step Explanation
// let text = "Hello World";

// We created a string.

// let result = text.slice(0, 5);

// slice(0, 5) means:

// Start from index 0 → H
// Stop before index 5 → (space not included)

// Indexes:

// H e l l o   W o r l d
// 0 1 2 3 4 5 6 7 8 9 10

// So it takes: H e l l o

// console.log(result);

//  Prints "Hello"

// 8. Common Beginner Mistake

//  Mistake: Thinking end index is included

// text.slice(0, 5) // NOT including index 5

// 👉 Many students think it will include index 5 — but it does NOT.

// 9. One Small Practice Question

//  Try this:

let str = "JavaScript";

// 🔹 Task: Use slice() to get "Script"
let js=str.slice(0,4)
console.log(js);