const numbers = [1, 2, 2, 3, 4, 4, 5]

// const uniqueNumbers = [...new Set(numbers)]



const uniqueNumbers = numbers.filter((num, index) => {
    return numbers.indexOf(num) === index;
})
console.log(uniqueNumbers);