/** @format */

//Create an array and initialise it with 4 grocery list items.
let groceries = ['Bread', 'Milk', 'Cheese', 'Apples'];

//Create a function which will display each item in the array as list elements in the <ul> tag.
function displayGroceries() {
  //Get the <ul> tag by its ID.
  const list = document.getElementById('itemList');

  //Clear the list before adding (this would be incase the function is called more that once)
  list.innerHTML = '';

  //looping through the grocery array.
  groceries.forEach((item, index) => {
    //creating a <li> element for each grocery item
    const listItem = document.createElement('li');
    //setting the text content of the li to the item in the grocery list.
    listItem.textContent = item;

    //Style 2 items to show that they have been bought.
    if (index === 1 || index === 3) {
      //adding "line-through" adds a strike-through on the grocery item.
      listItem.style.textDecoration = 'line-through';
      //this would change the text color.
      listItem.style.color = 'gray';
    }
    //Adding the <li> to the <ul>
    list.appendChild(listItem);
  });
}
//The function should run as the page loads (automated function)
window.onload = displayGroceries;

//Reference - https://www.w3schools.com/js/js_htmldom_document.asp
//Reference - https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting
