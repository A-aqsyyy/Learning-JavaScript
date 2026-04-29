// toUpperCase()
// Definition in Easy Words

// This method converts all letters of a string into CAPITAL (UPPERCASE) letters.

// Simple:
// "hello" → "HELLO"

// Syntax
// string.toUpperCase()


// 4. Why We Use This Method

// We use this when we want:

// To make text consistent (e.g., usernames, emails)
// To compare strings without case issues
// To display text in bold/strong style (uppercase)

//Example in real world:

// Login systems (compare input)
// Search filters
// Formatting title


// One Real Code Example
let name = "qamar";
let result = name.toUpperCase();

console.log(result);

// Output
// QAMAR

// Step Explanation
// Step 1:
// let name = "qamar";

//  We created a variable name and stored "qamar" in it.

// let result = name.toUpperCase();

//  We used toUpperCase()
//  It converted "qamar" → "QAMAR"
//  Stored in result

// step 3:
// console.log(result);

//  This prints the result in the console.


// . Common Beginner Mistake 

//  Mistake:

// name.toUpperCase;

//  Problem: Missing ()
// This will NOT run the method.

//  Correct:
// name.toUpperCase();

// One Small Practice Question 

//  Try this:

let city = "faisalabad";

// ➡ Convert it to uppercase and print it.
let backup=city.toUpperCase()
console.log(backup);

// 1. Method Name

// toLowerCase()

// 2. Definition in Easy Words

// This method converts all letters of a string into small (lowercase) letters.

//  Simple:
// "HELLO" → "hello"

// Syntax
// string.toLowerCase()

// 4. Why We Use This Method

// We use this when:

// Comparing user input (case-insensitive comparison)
// Cleaning/formating data
// Search functionality (so "Hello" and "hello" match)

//  Real example:
// If a user types:

// "Qamar@GMAIL.com"
// We convert it to:

// "qamar@gmail.com"

// 5. One Real Code Example
let email = "QAMAR@GMAIL.COM";
let data = email.toLowerCase();

console.log(data);
// Output

// qamar@gmail.com

// 7. Step-by-Step Explanation

// Step 1:
// let email = "QAMAR@GMAIL.COM";
// We stored an uppercase email in a variable.

// Step 2:
// let result = email.toLowerCase();

//  toLowerCase() converts ALL letters to small letters
//  "QAMAR@GMAIL.COM" → "qamar@gmail.com"

// Step 3:
// console.log(result);

// Prints the final result.
// 8. Common Beginner Mistake 

//  Mistake:
// Thinking it changes the original variable

// let text = "HELLO";
// text.toLowerCase();

// console.log(text); // Still HELLO 

//  Strings are immutable (they don’t change)

//  Correct:

// text = text.toLowerCase();
// 9. One Small Practice Question 

//  Try this:

let country = "PAKISTAN";

// ➡ Convert it into lowercase and print it.
let bakup2=country.toLowerCase()
console.log(bakup2);