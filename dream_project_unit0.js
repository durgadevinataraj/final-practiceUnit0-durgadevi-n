//Dream Project - Building an ordering console application for an Indian restaurent I might own in future :)
//Customers select a curry using a short menu code (e.g., "BC" for Butter Chicken) instead of typing the full dish name
//Prices, vegetarian status, and dish names are stored in a mixed-type array, with side dish options organized in a multi-dimensional array
//Customers can choose their spice level, add and remove side dishes dynamically, and optionally upgrade to a Thali Combo
//The app generates a final itemized receipt with a unique order number and total price


const readline = require("readline-sync");
let curryUnicode = "\u{1F35B}";
console.log("*******************************************************");
console.log("        WELCOME TO DD's SPICE CENTRAL" + curryUnicode);
console.log("*******************************************************");

// PSEUDOCODE:
// 1. Ask the customer for their name
// 2. Greet them using a template literal
let customerName = readline.question("May I know your good name :").trim();

// Module :STRINGING CHARACTERS TOGETHER
// Used Template Literals to build a dynamic greeting string by using "customerName"
// variable directly into the string using ${} instead of using
// string concatenation with the + operator.
  console.log(`\nNamaste ${customerName}, let's build your perfect meal!\n`);

// BUILDING ARRAYS - Mixed type array

// Each curry is its own sub array that mixes a
// STRING (name), a NUMBER (price), a BOOLEAN (isVegetarian), and a
// STRING (menuCode) together. The menu code lets the customer order
// by typing a short code instead of the whole dish name.
let curryMenu = [
  ["Butter Chicken", 13.50, false, "BC"],
  ["Paneer Tikka Masala", 12.00, true, "PTM"],
  ["Chenna Masala", 10.50, true, "CM"],
  ["Lamb Curry", 15.00, false, "LC"]
];

//Module: Building Arrays - simple array
// PSEUDOCODE:
// 1.Build a simple array of just the curry CODES for displaying the menu
//  2.validating the customer's input) by looping through curryMenu
let curryCodes = [];
for (let i = 0; i < curryMenu.length; i++) {
  curryCodes.push(curryMenu[i][3]);
}

//Module: Building Arrays - multi-dimensional array

// Each sub array represents ONE side-dish category, and the items
// inside that sub array are the specific choices available.
// sideCategories[0] = "Breads" category, sideCategories[0][1] = "Naan"
let sideCategories = [
  ["Breads", "Naan", "Garlic Naan", "Roti", "Paratha"],
  ["Rice", "Basmati Rice", "Jeera Rice", "Biryani Rice"],
  ["Extras", "Raita", "Papadum", "Lemon", "Pickle"]
];
// Displying the curry menu to the customer 
console.log("\nCurry menu:");
for (let i = 0; i < curryMenu.length; i++) {
  let vegLabel = "";
if (curryMenu[i][2]) {
  vegLabel = " (Vegetarian)";
}
console.log("[" + curryMenu[i][3] + "] " + curryMenu[i][0] + ": $" + curryMenu[i][1].toFixed(2) + vegLabel);
}

console.log("\nSide dish categories available:");

// Module : Control Structures and Logic - "for" loop

// PSEUDOCODE:
// 1.FOR each category in sideCategories print the category name (first item in the inner array)
// 2.print the remaining items in that category
// 3.Using a "for" loop with .length so it automatically adjusts no matter how many side dish categories exist in the array
for (let i = 0; i < sideCategories.length; i++) {
  console.log("- " + sideCategories[i][0] + ": " + sideCategories[i].slice(1).join(", "));
}

// Module : Control Structures and Logic - "while" loop

// PSEUDOCODE:
// 1. Ask the customer to type a CODE (like "BC") instead of the full name
// 2. Convert their input to uppercase, since codes are stored in uppercase
// 3. Validate that the code exists before moving on
let curryCode = readline.question("\nEnter the code for your curry choice (e.g. BC): ").trim().toUpperCase();

while (!curryCodes.includes(curryCode)) {
  // .includes() checks if the array contains this exact value
  console.log("Sorry, that code isn't on the menu. Please try again.");
  curryCode = readline.question(curryCodes.join(" | ") + ": ").trim().toUpperCase();
}

// Module : USING ARRAY -  Using a mixed type array to drive a price calculation

// PSEUDOCODE:
// 1.FOR each curry entry in curryMenu
// 2.IF this entry's code (index 3) matches curryCode
// 3.save this entry's name (index 0), price (index 1)
// 4.vegetarian flag (index 2) for use later in the order
let curryChoice = "";
let selectedCurryPrice = 0;
let selectedIsVegetarian = false;
for (let i = 0; i < curryMenu.length; i++) {
  if (curryMenu[i][3] === curryCode) {
    curryChoice = curryMenu[i][0];
    selectedCurryPrice = curryMenu[i][1];
    selectedIsVegetarian = curryMenu[i][2];
  }
}

console.log(`Great choice: ${curryChoice} ($${selectedCurryPrice.toFixed(2)})${selectedIsVegetarian ? " - vegetarian" : ""}!`);


//Module : VALUES, DATA TYPES, AND OPERATIONS

// Boolean data type - tracks a yes/no decision
let wantsExtraSpicy = readline.question("\nWould you like it extra spicy? (yes/no): ").trim().toLowerCase();

// Using a boolean data type together with Implicit Type Conversion
// isExtraSpicy is a true boolean value (true/false)
let isExtraSpicy = wantsExtraSpicy === "yes";

// Implicit type conversion example:
// JavaScript automatically converts the boolean "isExtraSpicy" into the
// string "true" or "false" when it is combined with a string using +
console.log("Confirmation on the spiciness: " + isExtraSpicy);


// Escaping quotation marks example - since we want literal quotes
// INSIDE a normal double-quoted string, we escape them with \"
// \n creates a newline, \t creates a tab indent before the chef's message
let specialMessage = "The chef says: \"This curry is made with fresh ground spices!\"\n\t- Enjoy your meal!";
console.log("\n" + specialMessage);


//Module: CONTROL STRUCTURES AND LOGIC &  MODULE USING ARRAY methods  (push, pop )

// PSEUDOCODE:
//1.Using a boolean expression combined with a do...while loop
//2.The do...while loop guarantees the customer is asked AT LEAST ONCE,even before we check if they typed "done"
//3.Use push() to add side dishes to orderSides array
//4.Use pop() to remove the last entry in orderSides array if customer wants to remove the last side dish


let orderSides = []; // empty array that will store chosen side dishes
console.log("\nEnter side dishes one at a time (naan, rice, raita, etc). Type 'done' when finished.");

let addingSides = true;
do {
  let sideInput = readline.question("Add a side (or 'done'): ").trim().toLowerCase();

  // Boolean expression: combines a comparison with logical NOT (!)
  if (sideInput !== "done" && sideInput.length > 0) {
    orderSides.push(sideInput); // .push() adds item to the END of the array
    console.log(`Added "${sideInput}". Current sides: ` + orderSides.join(", "));
  } else if (sideInput === "done") {
    addingSides = false; // this stops the do...while loop
  } else {
    console.log("That side was empty, please try again.");
  }
} while (addingSides);

// Let the customer remove the last side if they change their mind
let removeLast = readline.question("\nDo you want to remove your LAST side dish? (yes/no): ").trim().toLowerCase();
if (removeLast === "yes" && orderSides.length > 0) {
  let removedSide = orderSides.pop(); // .pop() removes the last item and returns it
  console.log(`Removed "${removedSide}" from your order.`);
}


//Module :  CONTROL STRUCTURES AND LOGIC - Thali Combo Decision
//Used Boolean expressions "isThali" to check if they answered yes or no
let wantsThali = readline.question("\nWould you like to upgrade to a Thali Combo (extra rice + dessert)? (yes/no): ").trim().toLowerCase();
let isThali = wantsThali === "yes";

let curryPrice = selectedCurryPrice;
let thaliUpgradePrice = 4.5;

// Boolean expressions combined with && and || (logical operators)
if (isThali && isExtraSpicy) {
  console.log("You get a Thali Combo AND extra spicy - a feast fit for royalty!");
} else if (isThali || isExtraSpicy) {
  console.log("You selected either the Thali Combo or extra spicy.");
} else {
  console.log("Just the curry, no upgrades - simple and satisfying!");
}

// Module: USING ARRAYS
// Using the .length property together with array methods
// to calculate a final total price based on how many sides were chosen
let totalPrice = curryPrice;
if (isThali) {
  totalPrice = totalPrice + thaliUpgradePrice; 
}
// Extra sides past the first 2 free ones cost $1.50 each
if (orderSides.length > 2) {
  let extraSides = orderSides.length - 2;
  totalPrice = totalPrice + (extraSides * 1.5);
}


// Module : Stringing Characters Together
//STRING METHODS charCodeAt() implemented in order number generation.
// Generate a unique numeric Order Number using the customer's initial
// code, combined with details from the rest of the order (arithmetic
// operations on values we've already collected)

let firstLetterCode = customerName.charCodeAt(0);
let orderNumber = (firstLetterCode * 100) + (orderSides.length * 10) + (isThali * 1);

// FINAL RECEIPT GENERATION :  Template Literals + String Methods combined
console.log("\n~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");
console.log("                 ORDER RECEIPT");
console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~\n");
console.log(`Order Number: #${orderNumber}`);
console.log(`Customer: ${customerName}`);
console.log(`Order: ${curryChoice} (code: ${curryCode})`);
console.log(`Extra Spicy: ${isExtraSpicy ? "Yes" : "No"}`);
console.log(`Sides (${orderSides.length}): ${orderSides.length > 0 ? orderSides.join(", ") : "none"}`);
console.log(`Thali Combo: ${isThali ? "Yes (+extra rice & dessert)" : "No"}`);
console.log(`TOTAL: $${totalPrice.toFixed(2)}`);
console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");
console.log("Thank you for your order! Enjoy your meal");
console.log("~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~");
