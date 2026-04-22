// complete the challenge here 👇

/**
 * 1. Initiate the Launch Sequence:

   - Bind a click event to the button with `id="launchButton"`.
   - When the button is clicked, add the class `launch` to an element with the class `rocket`
   - When the class is added you should see a rocket svg animate from top to bottom of the right hand side of the page.
 */
document.getElementById("launchButton").addEventListener("click", () => {
    document.querySelector(".rocket").classList.add("launch");
})

/**
 * 2. Monitor the Control Input:

   - Find the input field with `id="controlInput"`.
   - Bind a keydown event to the input field.
   - When a key is pressed, log the key that was pressed.
 */
document.getElementById("controlInput").addEventListener("keydown", (e) => {
    console.log(e.key);
});


/**
 * 3. Track the Mouse Coordinates:

   - Bind a mousemove event to the document.
   - When the mouse is moved, set the top and left position of the element with the class `star` to the event `clientX` and `clientY` properties so that the star svg image follows the mouse around.

> 💡 HINT: The `clientX` and `clientY` props are provided as numbers while the style `top` and `left` expect a value that includes the unit `px`
 */
const star = document.querySelector(".star");
document.addEventListener("mousemove"), (e) => {
    star.style.left = `${e.clientX}px`;
    star.style.top = `${e.clientY}px`;
}

/**
 * 4. Activate the Hyperdrive:

   - Find the button with `id="hyperdriveButton"`.
   - Bind a double-click event to the button.
   - When the button is double-clicked, add the `hyperdrive` class to the document body
   - This will apply a background image to the body
 */
document.getElementById("hyperdriveButton").addEventListener("dblclick", (e) => {
    document.body.classList.add("hyperdrive");
});

