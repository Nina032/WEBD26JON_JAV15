function lastLetter(str) {
    return str[str.length - 1]   //str[3] - om ord är 4 tecken lång
}

function lastLetterV2(str) {
    return str.slice(-1);
}

console.log(lastLetter("Nina")); // "a"
console.log(lastLetterV2("Hanna"));

