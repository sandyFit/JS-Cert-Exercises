// complete the challenge here 👇


/**
 * 1. Discover the Enchanted Scroll:

   - Find the element with `id="scroll"` on the page.
   - Log the result.

 */
const element = document.getElementById("scroll");
console.log(element);


// 2. Decipher the Ancient Spell
console.log(element.textContent);

// 3. Rewrite the Spell
element.textContent = "New Spell";


// 4. Reveal the Magic Attribute
console.log(element.getAttribute("data-magic"));


// 5. Enchant the Scroll's Appearance
element.style.color = "blue";


// 6. Bestow a Magical Class
element.classList.add("enchanted");


// 7. End the Game with a Magical Finale
const msg = document.createElement("p");
msg.textContent = 'Congratulations! You have mastered the DOM Magic!';
msg.setAttribute("data-magic", "finale");
msg.style.backgroundColor = "green";
msg.style.color = "white";
document.body.appendChild(msg);

