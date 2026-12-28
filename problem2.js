const numbers = [1, 2, 2, 3, 4, 4, 5]

const uniqueNum = [...new Set(numbers)]

console.log(uniqueNum);



const uniqueNumbers = numbers.filter((num, index) => {
    return numbers.indexOf(num) === index;
})

console.log(uniqueNumbers);


const uniqueNumber = []

for (const num of numbers) {
    if (!uniqueNumber.includes(num)) {
        uniqueNumber.push(num)
    }
}
console.log(uniqueNumber);