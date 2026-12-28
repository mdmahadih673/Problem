const srt = 'javascript'

const vowels = 'aeiou'

const resuls = []

// for(const char of srt){
//     if(vowels.includes(char)){
//         resuls.push(char)
//     }
// }

const vowel = srt.toLocaleLowerCase().split("").filter(char =>{
    return vowels.includes(char)
})
console.log(vowel);