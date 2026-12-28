const number = [12, 54, 15, 64, 51, 15, 35, 45, 65, 78, 98, 45, 12, 54, 15, 64, 51, 15, 35, 45, 65, 78, 98];

const evenNumbers = number.filter(num => num % 2 === 0)


const notEvenNumbers = number.filter(num => num % 2 !== 0)

console.log((notEvenNumbers),(evenNumbers));

