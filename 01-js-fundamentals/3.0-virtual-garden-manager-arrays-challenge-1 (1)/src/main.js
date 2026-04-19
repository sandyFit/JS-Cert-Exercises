/*Requirements
In this challenge, you'll create a simple virtual garden management system using JavaScript arrays. 
You'll be planting seeds, watching them grow, and maintaining your garden.  */

// Plant Your Seeds:
// Create an array called garden with the following seeds: "Tomato", "Carrot", "Lettuce", "Cucumber", "Pepper"
const garden = ["Tomato", "Carrot", "Lettuce", "Cucumber", "Pepper"];
// Log the contents of your garden
// Initial garden: [contents of the garden array]
console.log(`Initial garden:  ${garden}`);

// Garden Growth:
// Add "Pumpkin" to the end of your garden array
garden.push("Pumpkin");
// Add "Sunflower" to the beginning of your garden array
garden.unshift("Sunflower");
// Log the updated contents
// Updated garden: [contents of the garden array]
console.log(`Updated garden: ${garden}`);
// Log the number of plants in your garden
// Number of plants: [length of the garden array]
console.log(`Number of plants:  ${garden.length}`);

// Harvest Time:
// Remove the last plant from your garden array
garden.pop();
// Remove the first plant from your garden array
garden.shift();
// Log the harvested plants
// Harvested: [first removed plant] and[last removed plant]
console.log(`Harvested: ${garden}`);

// Garden Maintenance:
// Find the index of "Cucumber" in your garden array
const cucumberIndex = garden.indexOf("Cucumber");
// Replace "Cucumber" with "Bell Pepper"
garden[3] = "Bell Pepper";
// Log the index where the replacement occurred
console.log(cucumberIndex);
// Replaced plant at index: [index of Cucumber]
// Log the updated garden
// Garden after replacement: [contents of the garden array]
console.log(`Garden after replacement: ${garden}`);

// Garden Health Check:
// Check if your garden includes "Weeds"
const weeds = garden.includes("weeds");
// Log the results
// Garden includes Weeds: [true or false]
console.log(`Garden includes Weeds: ${weeds}`);
