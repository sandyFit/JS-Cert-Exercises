/**
 * In this challenge, your mission is to create a simple space exploration game using JavaScript operators. 
 * You'll be managing your spaceship's resources, navigating through space, and encountering aliens.
 */
// Spaceship Initialization
let fuelLevel = 100
let oxygenLevel = 100
const crewMembers = 5
let alienEncounters = 0
let distanceTraveled = 0

// 1. Get Going:
// Simulate the spaceship traveling by setting distanceTraveled to a new value: 70
distanceTraveled = 153;

// 2. Resource Management:
// For every 10 units of distanceTraveled, reduce fuelLevel by 5
let fuelReduction = distanceTraveled / 10;
fuelLevel -= fuelReduction * 5;

// Log the number of fuel reductions and the current fuelLevel as the following message:
// Fuel reductions: [value here], Current fuel level: [value here]
console.log(`Fuel reductions: ${fuelReduction}, Current fuel level: ${fuelLevel}`);

// Fuel is low when there are 30 or less units left
const low = fuelLevel <= 30;

// Log the status of the fuel
// Fuel is low: [value here: true or false]
console.log(`Fuel is low: ${low}`);

// 3. Oxygen Consumption:
// Oxygen is consumed at a rate of 1 unit per crew member per 100 units of distance
// Calculate the total oxygen consumed and subtract it from oxygenLevel
// Use a compound assignment operator(aka a modify - and - assign operator) for this calculation
const oxygenConsumption = distanceTraveled / 100 * crewMembers;
// Log the new oxygenLevel
// New oxygen level[real value here]
oxygenLevel -= oxygenConsumption;
console.log(`New oxygen level: ${oxygenLevel}`);
// Oxygen is low when there are less than 20 units left
const lowOxygen = oxygenLevel < 20;
// Log the status of the oxygen
// Oxygen is low: [value here: true or false]
console.log(`Oxygen is low: ${lowOxygen}`);

// 4. Alien Encounters
// Aliens will attack whenever you've traveled a distance that's an odd number of units(ie.has a remainder when divided by 2)
const aliensAttack = distanceTraveled % 2 !== 0;

// Log true or false for the alien encounter
// Crew encountered aliens: [real value here: true or false]
console.log(`Crew encountered aliens: ${aliensAttack}`);


// ignore this (it's useful for unit tests)
// window.distanceTraveled = distanceTraveled
