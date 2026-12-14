//Bygga välkomst meddelandet
let username = 'Nina';
let welcome = 'Howdy, ' + username + ' please check your order';

//Antal tile - sign
let sign = 'Montague House';
let tiles = sign.length;

//Beräkna priset
let subtotal = tiles * 5;
let shipping = 7;
let grandTotal = subtotal + shipping;

//Visa i HTMl
let el = document.getElementById('greeting');
el.textContent = welcome;

let elSign = document.querySelector('#userSign');
elSign.textContent = sign;

let elTiles = document.querySelector('#tiles');
elTiles.textContent = tiles;

let elSubTotal = document.querySelector('#subTotal');
elSubTotal.textContent = '$'+ subtotal;

let elShipping = document.querySelector('#shipping');
elShipping.textContent = '$'+ shipping;

let elGrandTotal = document.querySelector('#grandTotal');
elGrandTotal.textContent = '$'+ grandTotal;

