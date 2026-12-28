const srt = "hello"

const reverses = srt.split("").reverse().join("")

console.log(reverses);


const str = "javascript"
let reverse = "";

for (let i = str.length - 1; i >= 0; i--){
    reverse += str[i]
}

console.log(reverse);

