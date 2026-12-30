fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];

let result = {};

for (let i = 0; i < fruits.length; i++) {

    if (result[fruits[i]]) {
        result[fruits[i]]++;
    } else {
        result[fruits[i]] = 1;
    }
}

console.log(result);
