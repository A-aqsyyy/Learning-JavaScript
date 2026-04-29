// 1. Method Name

// includes()

// 2. Definition in Easy Words

// includes() is used to check if a string contains a specific word or text.

//  Simple: It tells you true or false.

// 3. Syntax
// string.includes(searchValue, start)
// searchValue → the word you are looking for
// start (optional) → position to start searching
// 4. Why We Use This Method

// We use includes() when:

// Checking if text exists (like validation)
// Searching keywords (e.g., email check, form input)
// Filtering or matching data in real applications



// 5. One Real Code Example
let letter = "I love JavaScript";
let ret = letter.includes("JavaScript");
console.log(ret);
// 6. Output
// true
// 7. Step-by-Step Explanation
// let text = "I love JavaScript";

//  A string is created.

// let result = text.includes("JavaScript");

//  It checks if "JavaScript" exists in the string
//  It finds it → so result becomes true

// console.log(result);

//  Prints true

// 8. Common Beginner Mistake

//  Mistake: Ignoring case sensitivity

// text.includes("javascript")

// This will return false 
//  Because "JavaScript" ≠ "javascript"

// 9. One Small Practice Question
let coun = "Welcome to Pakistan";
let check=coun.includes("Pakistan")
console.log(check);

// 🔹 Task: Check if "Pakistan" exists in the string

// 🔥 Bonus Tip

// To avoid case issues:

// text.toLowerCase().includes("javascript")


// 1. Method Name
// indexOf()

// 2. Definition in Easy Words
// indexOf() is used to find the position (index) of a word or character in a string.
//  Simple: It tells you where something is in the string.

// 3. Syntax
// string.indexOf(searchValue, start)


// searchValue → what you want to find


// start (optional) → where to start searching



// 4. Why We Use This Method
// We use indexOf() when:


// Finding position of text


// Checking if something exists


// Working with string data (validation, parsing, etc.)



// 5. One Real Code Example
let sent= "Hello World";
let receve = sent.indexOf("World");
console.log(receve);

// 6. Output
// 6

// 7. Step-by-Step Explanation
// let text = "Hello World";
//  A string is created.
// let result = text.indexOf("World");
//  It searches for "World"
//  Finds it starting at index 6
// Indexes:
// H e l l o   W o r l d0 1 2 3 4 5 6 7 8 9 10
// console.log(result);
//  Prints 6

// 8. Common Beginner Mistake
//  Mistake: Not checking for -1
// text.indexOf("Java")
//  If not found → returns -1 
//  Many beginners forget to handle this case

// 9. One Small Practice Question
let dep = "Frontend Developer";
// 🔹 Task: Find the index of "Developer"
let drop=dep.indexOf("Developer")
console.log(drop);

// 🔥 Bonus Tip
// You can check existence like this:
// if (text.indexOf("World") !== -1) {  console.log("Found!");}
