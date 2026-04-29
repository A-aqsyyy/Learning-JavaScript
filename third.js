// 1. Method Name

// substring()

// 2. Definition in Easy Words

// substring() is used to take a part of a string between two positions.

// Simple: It cuts text from a string just like slice(), but with some small differences.

// 3. Syntax
// string.substring(start, end)
// start → starting index
// end → ending index (not included)
// 4. Why We Use This Method

// We use substring() when:

// We need part of a string between two positions
// Extracting data like names, IDs, etc.
// Cleaning or formatting text in real apps


// 5. One Real Code Example
let forsub = "Hello World";
let resu = forsub.substring(0, 5);
console.log(resu);
// 6. Output
// Hello
// 7. Step-by-Step Explanation
// let text = "Hello World";

//  A string is created.

// let resu = text.substring(0, 5);

//  It starts from index 0 (H)
//  Stops before index 5

// Indexes:

// H e l l o   W o r l d
// 0 1 2 3 4 5 6 7 8 9 10

//  So result = "Hello"

// console.log(resu);

//  Prints "Hello"

// 8. Common Beginner Mistake

//  Mistake: Using negative values

// text.substring(-3, 5)

//  substring() does NOT support negative numbers
//  It treats negative values as 0

// 9. One Small Practice Question
let forprac = "Programming";

// 🔹 Task: Use substring() to get "gram"
let subvalue=forprac.substring(3,7)
console.log(subvalue);

//  Bonus (Important Difference from slice)
// slice()  supports negative indexes
// substring()  does NOT support negative indexes

// 1. Method Name

// replace()

// 2. Definition in Easy Words

// replace() is used to change a part of a string with something else.

//  Simple: It finds a word and replaces it with a new word.

// 3. Syntax
// string.replace(searchValue, newValue)
// searchValue → the word you want to find
// newValue → the word you want to replace it with
// 4. Why We Use This Method

// We use replace() when:

// Fixing text (like correcting spelling)
// Changing words dynamically (e.g., username, messages)
// Cleaning or formatting data in real applications


// 5. One Real Code Example

let para = "I like cats";
let back = para.replace("cats", "dogs");
console.log(back);
// 6. Output
// I like dogs

// 7. Step-by-Step Explanation
// let text = "I like cats";

//  A string is created.

// let result = text.replace("cats", "dogs");

//  It searches for "cats"
//  Replaces it with "dogs"

// console.log(result);

//  Prints "I like dogs"

// 8. Common Beginner Mistake
//  Mistake: Thinking it replaces all words

// let text = "cats cats cats";
// text.replace("cats", "dogs");

// 👉 Output will be:

// dogs cats cats

// ⚠️ Only the first match is replaced (not all)

// 9. One Small Practice Question

let rep = "I love Java";

// 🔹 Task: Replace "Java" with "JavaScript"

let method=rep.replace("Java","Javascript")
console.log(method);

// 🔥 Bonus Tip

// If you want to replace all matches, use:

// text.replaceAll("cats", "dogs");