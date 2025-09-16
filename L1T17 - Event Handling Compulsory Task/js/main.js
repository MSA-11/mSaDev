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

    //A value of‘\u00D7’,which represents the character ‘x’ in unicode.
    //Adding <span> with "x" character.
    const closeBtn = document.createElement('span');
    closeBtn.className = 'close';
    closeBtn.textContent = '\u00D7';
    //This would attach the span to the list item.
    listItem.appendChild(closeBtn);

    //Adding the <li> to the <ul>
    list.appendChild(listItem);
  });

  //This would be the call functionality to delete an item from the shopping list.
  attachDeleteEvents();
}

function attachDeleteEvents() {
  const closeButtons = document.getElementsByClassName('close');

  for (let i = 0; i < closeButtons.length; i++) {
    closeButtons[i].addEventListener('click', function () {
      const li = this.parentElement;
      const itemText = li.firstChild.textContent;

      //Removing the item from the array.
      groceries = groceries.filter((item) => item !== itemText);

      //Hiding the item from the UI.
      li.style.display = 'none';
    });
  }
}

//Function to Add a new item to the input box.
function addGroceryItem() {
  const input = document.getElementById('input');
  //To remove any spaces
  const newItem = input.value.trim();

  if (newItem === '') {
    alert('Please enter item name');
  } else {
    //Adding to the array.
    groceries.push(newItem);
  }

  //Clear the input box
  input.value = '';

  //Show the updated list.
  displayGroceries();
}

//Toggle check when list item is clicked.
document.getElementById('itemList').addEventListener('click', function (e) {
  if (e.target.tagName === 'LI') {
    e.target.classList.toggle('checked');
  }
});

//Add item when the Enter key is selected in the input.
document.getElementById('input').addEventListener('keyup', function (e) {
  if (e.key === 'Enter') {
    //Simulation the button click.
    document.getElementById('addButton').click();
  }
});

//The function should run as the page loads (automated function)
window.onload = displayGroceries;

//Reference - https://www.w3schools.com/js/js_htmldom_document.asp
//Reference - https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting
//Reference - https://stackoverflow.com/questions/8776543/how-to-catch-event-keycode-and-change-it-to-another-keycode
//Reference - https://developer.mozilla.org/en-US/docs/Web/API/KeyboardEvent/keyCode#browser_compatibility
//Reference - https://www.w3schools.com/jsref/dom_obj_html_domtokenlist.asp
//Reference - https://www.w3schools.com/css/css_examples.asp
//Reference - https://www.w3schools.com/tags/ev_onclick.asp
