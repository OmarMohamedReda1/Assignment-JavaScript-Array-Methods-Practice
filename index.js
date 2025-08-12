
// Array.prototype.filter()
    // 1. Filter the list of inventors for those who were born in the 1500's

const bornIn1500s = inventors.filter(
  inventor => inventor.year >= 1500 && inventor.year < 1600
);
console.log("1. Born in 1500's:", bornIn1500s);



  // Array.prototype.map()
    // 2. Give us an array of the inventors first and last names


    const fullname = inventors.map(
inventor => `${inventor.first} ${inventor.last}`);
console.log(fullname); 
       


    // Array.prototype.sort()
    // 3. Sort the inventors by birthdate, oldest to youngest



whoisbigger = inventors.slice().sort((a, b) => a.year - b.year);
console.log(whoisbigger)


    // Array.prototype.reduce()
    // 4. How many years did all the inventors live all together?



const sumyears = inventors.reduce(
  (total, inventor) => total + (inventor.passed - inventor.year),
  0
);
console.log(sumyears);
    // 5. Sort the inventors by years lived

sortedyearslived = inventors
.slice()
.sort((a, b) => (b.passed - b.year) - (a.passed - a.year));
    console.log(sortedyearslived)

    // 6. sort Exercise
    // Sort the people alphabetically by last name





sortedbylastname = people.slice().sort((a, b) => {
    const [alast] = a.split(", ");
    const [blast] = b.split(", ");
    return alast.localeCompare(blast);
});
console.log(sortedbylastname);







    