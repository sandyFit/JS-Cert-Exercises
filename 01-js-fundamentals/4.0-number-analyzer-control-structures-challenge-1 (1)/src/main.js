// complete the challenge here 👇
const numbers = [23, 54, 32, 87, 47, 15, 98, 6, 63, 41];
let even = 0;
let odd = 0;
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % 2 === 0) {
        even++;
    } else odd++;
}

console.log(`Even numbers: ${even} \nOdd numbers: ${odd}`)
console.log('\n=== CLASSIFY NUMBERS ===');

let low = 0;
let medium = 0;
let high = 0; 

for (let num of numbers) {
    if (num < 30) {
        low++;
    }
    else if (num > 30 && num < 70) {
        medium++;
    } else {
        high++;
    }
    
}
console.log(`Low numbers: ${low} \nMedium numbers: ${medium} \nHigh numbers: ${high}`);

console.log('\n=== AVERAGE & SUM ===');
const sum = numbers.reduce((acc, num) => (acc + num));
const average = sum / numbers.length;
console.log(`Sum = ${sum} \nAverage: ${average}`);

console.log('\n=== FUNCTIONS ===');
function createPotion(baseIngredient = "water",
    catalystIngredient = "moonstone dust",
    powerBooster = "dragon breath") {

    return `"A mystical brew of ${baseIngredient}, ${catalystIngredient}, and ${powerBooster}!"`
}

const potion1 = createPotion();
const potion2 = createPotion("witch hazel");
const potion3 = createPotion("toadstool extract", "pixie wings");
const potion4 = createPotion("shadow essence", "vampire tears", "phoenix ash");
console.log(potion1);
console.log(potion2);
console.log(potion3);
console.log(potion4);

const castCharm = function (target) {
    return `May luck and fortune smile upon ${target}`;
};
console.log("\n=============");
console.log(castCharm("Elara the Elf"));

const calculateSpellPower = (age) => {
    return `Your spell power is: ${age + 10}`;
}
console.log(calculateSpellPower(25));

const elementalSpells = ["castFireball", "summonWaterSpout", "allLightning"];

function castFireball(power) {
    return `Fireball blazes with power ${power}!` 
}
function summonWaterSpout(power) {
    return `Water spout surges with power ${power}`;
}
function allLightning(power) {
    return `Lightning strikes with power ${power}`
}

console.log("\n=============");
function determineSpellStrength(level) {
    if (level < 50) return "Weak";
    else if (level > 50 && level < 100) return "Medium";
    return "Strong";
}
console.log(determineSpellStrength(20));
console.log(determineSpellStrength(75));
console.log(determineSpellStrength(150));

console.log("\n=============");
const transformedIngredients = [];
function transformIngredients(ingredientes, transformer) {
    for (let ing of ingredientes) {
        transformedIngredients.push(transformer(ing));
    }
    return transformedIngredients;
}
transformIngredients([
    'newt eyes',
    'toe of frog',
    'wool of bat',
    'tongue of dog'
], (ingredient) => `enchanted ${ingredient}`);
console.log(transformedIngredients);
