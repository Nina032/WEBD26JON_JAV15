const bok = {
     titel: "Harry Potter",
     forfattare: "J.K Rowling",
     sidor: 300
};

const bocker = [
    {
        titel: "Harry Potter 2",
        forfattare: "J.K Rowling",
        sidor: 300
    },
    {
        titel: "Hobbiten",
        forfattare: "J.K Rowling",
        sidor: 310
    }
];

//Skriv ut titeln
console.log(bok.titel);
console.log(bok.sidor)

//Ändra antal sidor
bok.sidor = 350;

//Skriv ut nya värdet
console.log(bok.sidor)

for(const bok of bocker) {
    console.log(bok.titel);
}

console.log(bocker[1].titel);