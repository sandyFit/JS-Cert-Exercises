/**
 * 1. The `<head>` section contains important metadata and resources. Find the text node of it's last child to uncover the first word.

   - Get the last child of the `<head>` DOM node.
   - Log it's text node to the console.
 */

const firstWord = document.head.lastElementChild.innerHTML;
console.log(firstWord); // Spiders

/**
 * 2.  The `<body>` section holds the content of the page. Find its first child (not necessarily an element) to reveal the second word.

   - Get the first child of the `<body>` DOM node.
   - Log it's text node to the console.

 */
const secondWord = document.body.firstChild;
console.log(secondWord); // have

/**
 * 3. The unordered list (`<ul>`) contains several items. Count the number of children it has to get the 3rd word.

   - Get the number of children of the `<ul>` DOM node.
   - Log the number to the console.
 */
const childrenCount = document.querySelector("ul").children.length;
console.log(childrenCount);
/**
 * Why this works
    document.querySelector("ul") → gets the <ul>
    .children → returns its child elements (<li>, etc.)
    .length → counts them
 */

const childrenCount2 = document.querySelectorAll("ul li").length;
console.log(childrenCount2); // 6
/**
 * This counts all <li> inside <ul>
    Returns a NodeList, so .length works directly
 */

const childrenCount3 = document.body.children[1].children.length;
console.log(childrenCount3);
/**
 * Fragile Solution:
 * You’re relying on:

    children[1] → “the second child of <body>”

    That assumes:

    The <ul> is always the second element
    No structure changes (like adding a <header> or <div>)

    One small HTML change → your code breaks silently.
 */

/**
 * 4. Get the second item within the unordered list to find the last word. 
   - Log it's inner text to the console.

 */
const ul = document.body.querySelector("ul");
const secondItem = ul.firstElementChild.nextElementSibling;

console.log(secondItem.textContent); // legs.

/**
 * 5. Siblings in the DOM are nodes that share the same parent. Find the next sibling of the `<ul>` to uncover the final piece of the message:

   - Get the next sibling of the `<ul>` element.
   - Log it's text to the console.

> 💡 HINT: The next sibling is NOT an element (it's a comment)

 */
let sibling = document.querySelector("ul").nextSibling;

while (sibling && sibling.nodeType !== 8) { // 8 = comment node
  sibling = sibling.nextSibling;
}

console.log(sibling.textContent); // That makes them great at crawling the web.
