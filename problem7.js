const isAnagram = (str1, str2) => {

    if (str1.length !== str2.length) {
        return false
    }

    const result1 = str1.split("").sort().join("")
    const result2 = str1.split("").sort().join("")

    return result1 === result2
}

console.log(isAnagram('listens', 'silent'));
console.log(isAnagram('listen', 'silent'));
