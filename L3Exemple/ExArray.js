const filmer = ["Avatar", "Titanic", "Inception"];

//Skriv ut det andra värdet
console.log(filmer[1]);

//Lägg till en film i slutet av array
filmer.push("Interstellar");

//Skriv ut alla filmer
for (const film of filmer)
{
    console.log(film);
}
