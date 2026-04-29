// 1. Method Name
// split()

// 2. Definition in Easy Words
// split() is used to break a string into parts and convert it into an array.
//  Simple: It splits a string into pieces.

// 3. Syntax
// string.split(separator, limit)


// separator → where to split (like space " ", comma ",")


// limit (optional) → number of parts



// 4. Why We Use This Method
// We use split() when:


// Converting text into an array


// Breaking sentences into words


// Handling CSV data, inputs, etc.



// 5. One Real Code Example
let value2 = "I love JavaScript";
let resfor = value2.split(" ")
;console.log(resfor);

// 6. Output
// ["I", "love", "JavaScript"]

// 7. Step-by-Step Explanation
// let text = "I love JavaScript";
//  A string is created.
// let result = text.split(" ");
//  " " (space) is used as separator
//  It splits the string wherever there is a space
//  Result becomes an array:
// ["I", "love", "JavaScript"]
// console.log(result);
// 👉 Prints the array

// 8. Common Beginner Mistake
//  Mistake: Forgetting separator
// text.split()
// 👉 This will NOT split properly
// 👉 It returns full string in array:
// ["I love JavaScript"]

// 9. One Small Practice Question
let fruits= "apple,banana,mango";
// 🔹 Task: Convert this into an array using split()
let fruitssplit=fruits.split(" ")
console.log(fruitssplit,);

// 🔥 Bonus Tip
// Split into characters:
// text.split("")
// 👉 Output:
// ["I"," ","l","o","v","e"," ","J","a","v","a","S","c","r","i","p","t"]





// 1. Method Name
// concat()

// 2. Definition in Easy Words
// concat() is used to join two or more strings together.
// 👉 Simple: It combines strings.

// 3. Syntax
// string.concat(string1, string2, ...)

// 4. Why We Use This Method
// We use concat() when:


// Joining multiple strings


// Creating full sentences (e.g., first name + last name)


// Combining dynamic data in apps



// 5. One Real Code Example
let firstName = "Qamar";
let lastName = "Saab";
let fullName = firstName.concat(" ", lastName)
;console.log(fullName);

// 6. Output
// Qamar Saab

// 7. Step-by-Step Explanation
// let firstName = "Qamar";let lastName = "Saab";
//  Two strings are created.
// let fullName = firstName.concat(" ", lastName);
//  " " adds space between words
//  Combines:


// "Qamar"


// " " (space)


// "Saab"


//  Result → "Qamar Saab"
// console.log(fullName);
//  Prints full name

// 8. Common Beginner Mistake
//  Mistake: Forgetting to add space
// firstName.concat(lastName)
//  Output:
// QamarSaab
//  No space — looks wrong

// 9. One Small Practice Question

let site = "Faisalabad";
let sea = "Pakistan";
 let countryfullname=site.concat(" "  ,sea)
 console.log(countryfullname);
// 🔹 Task: Join them like → "Faisalabad, Pakistan"

//  Bonus Tip
// You can also use + operator (more common):
// let fullName = firstName + " " + lastName;