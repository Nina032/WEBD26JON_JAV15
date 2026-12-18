//Lägg till element i start och slut av ul
let list = document.getElementsByTagName('ul')[0];
// let list = document.querySelector('ul');
// let list = document.querySelectorAll('ul');

//Lägg till li element i slut av ul
let newItemLast = document.createElement('li');         //Skapar element node
let newTextLast = document.createTextNode('cream');     //Skapar text node
newItemLast.appendChild(newTextLast);                   //Lägger till text node till element node
list.appendChild(newItemLast);                          //Lägger till element node i listan i DOM

//Lägg till li element i start av ul
let newItemFirst = document.createElement('li');        //Skapar element node
let newTextFirst = document.createTextNode('kale');     //Skapar text node
newItemFirst.appendChild(newTextFirst);                 //Lägger till text node till element node
list.insertBefore(newItemFirst, list.firstChild)        //Lägger till element node i start av listan i DOM

//Lägg till class .cool som class på li elements
let listItems = document.querySelectorAll('li');
for (let i = 0; i < listItems.length; i++) {
   listItems[i].className = 'cool';
}


//Lägg till räknare till heading
let heading = document.querySelector('h2');
let headingText = heading.firstChild.nodeValue;
let totalItems = listItems.length;
let newHeading = headingText + '<span>' + totalItems + '</span>';
heading.innerHTML = newHeading;