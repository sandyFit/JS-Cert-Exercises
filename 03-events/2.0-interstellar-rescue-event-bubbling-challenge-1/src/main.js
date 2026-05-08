// complete the challenge here 👇


/**
 * 1. Prevent Hyperlink to Black Hole:

- Find the anchor tag with `id="blackHoleLink"`.
- Bind(" a click event to the anchor tag.
- When the link is clicked, prevent the page navigation and log "Black Hole avoided!".
 */
const blackHoleLink = document.querySelector("#blackHoleLink");
blackHoleLink.addEventListener("click", (e) => {
    e.preventDefault();
    console.log("Black Hole avoided!");
})


/**
 * 2. Block Unauthorized Communications:

- Find the form with `id="communicationForm"`.
- Bind a submit event to the form.
- When the form is submitted, prevent the default submission and log the message "Unauthorized communication blocked!".
 */
const form = document.querySelector("#communicationForm");
form.addEventListener("submit", e => {
    e.preventDefault();
    console.log("Unathorized");
})


/**
 * 3. Activate Rescue Beacon:

- Find the button with `id="rescueBeaconButton"`.
- Bind a click event to the button.
- When the button is clicked, log "Rescue beacon activated!".
- Also, bind a click event to the document that logs "Rescue beacon deactivated!".
- Ensure that clicking the button does not trigger the document's click event.
 */
const button = document.querySelector("#rescueBeaconButton");
button.addEventListener("click", e => {
    console.log("Rescue beacon activated!");
})
document.addEventListener("click", e => {
    e.preventDefault();
})


/**
 * 4. Retrieve Space Supplies:

- Bind click events to all child `span` elements within the `id="suppliesContainer"` using 
    event delegation.
- When a supply item (`<span>` element) is clicked, log the text content of the clicked item.
- Ensure that clicking on the supply item does not trigger any parent element's event.
- Bind click event to the button element with `id="addSupplyButton"` and add a new supply 
    item to the `suppliesContainer` when clicked.
  - The new supply item should be a `<span>` element with the text content 
    "Supply {index}(Order index)".
  - The new supply item can be clicked to log its text content.
  - **Note**: Instead of binding click events for newly added Supply each time you click the 
    `id="addSupplyButton` button, use the event delegation approach to better bind events for 
  dynamically added elements.
 */
const suppliesContainer = document.querySelector("#suppliesContainer");
suppliesContainer.addEventListener("click", e => {
    if (e.target.tagName === "SPAN") {
        e.stopPropagation();
        console.log(e.target.textContent);
    }
})

const btn = document.querySelector("#addSupplyButton");
btn.addEventListener("click", e => {
    const newSupply = document.createElement("span");
    const index = suppliesContainer.children.length + 1;
    newSupply.textContent = `Supply ${index}`;
    console.log(newSupply.textContent);
    suppliesContainer.appendChild(newSupply);
})
