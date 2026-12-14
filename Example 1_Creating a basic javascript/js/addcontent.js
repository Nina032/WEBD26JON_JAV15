//Värde av datum och tid
let today = new Date();
let hourNow = today.getHours();
let greeting;

console.log('Tid nu: ' + hourNow);

//Kollar vilken del av dag det är och skapar meddelande
if (hourNow > 18) {
    greeting = 'Good evening!';
} else if (hourNow > 12) {
    greeting = 'Good afternoon!';
} else if (hourNow > 0) {
    greeting = 'Good morning!';
} else {
    greeting = 'Welcome';
}

//Skriva meddelande till HMTL
document.write('<h3>' + greeting + '</h3>');