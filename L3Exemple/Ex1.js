function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

console.log(capitalize("abcd")); //Abcd
console.log(capitalize("NINA")); //Nina
console.log(capitalize("dEfG")); //Defg