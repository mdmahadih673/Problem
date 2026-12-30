fruits = ["apple", "banana", "apple", "orange", "banana", "apple"];

let result = {};

for (let i = 0; i < fruits.length; i++) {
    let fruit = fruits[i];

    if (result[fruit]) {
        result[fruit]++;
    } else {
        result[fruit] = 1;
    }
}

console.log(result);
