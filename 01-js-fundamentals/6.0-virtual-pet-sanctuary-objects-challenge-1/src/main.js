// complete the challenge here 👇
/**
 * Creates a virtual pet object.
 * Uses property value shorthand for name, species, and mood.
 */
function createVirtualPet(name, species, mood) {
    return {
        name,
        species,
        mood
    };
}
console.log("\n=== Create Virtual Pet ===");
// Creating the pets
const pixel = createVirtualPet("Pixel", "dog", 0.8);
const bitsy = createVirtualPet("Bitsy", "cat", 0.6);
const datastream = createVirtualPet("Datastream", "fish", 0.5);

// Output to verify
console.log(pixel);
console.log(bitsy);
console.log(datastream);
console.log("\n=== Add to Sanctuary ===");

const petSanctuary = {};
function addToSanctuary(pet) {
    petSanctuary[pet.name] = pet;
}

addToSanctuary(pixel);
addToSanctuary(bitsy);
addToSanctuary(datastream);
console.log(petSanctuary);

console.log("\n=== Check Sanctuary ===");
function isPetInSanctuary(name) {
    return name in petSanctuary;
}
console.log(`Pixel is in the sanctuary: ${isPetInSanctuary("Pixel")}`);
console.log(`Glitch is in the sanctuary: ${isPetInSanctuary("Glitch")}`);

console.log("\n=== Pet Report ===");
function generatePetReport() {
    for (let petName in petSanctuary) {
        const pet = petSanctuary[petName];
        console.log(`Name: ${pet.name}, Species: ${pet.species}, Mood: ${pet.mood}`);
    }
}
const report = generatePetReport();
console.log(report);
console.log('=== --Happy Pets-- ===');

function findHappyPets(mood) {
    const happy = [];
    for (let petName in petSanctuary) {
        const pet = petSanctuary[petName];
        if (pet.mood >= mood) {
            happy.push(pet)
        };
    }
    return happy;
}
console.log(findHappyPets(0.7));
