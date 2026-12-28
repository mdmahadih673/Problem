const srt = 'javascript'

const vowels = 'aeiou'

const resuls = []

for(const char of srt){
    if(vowels.includes(char)){
        resuls.push(char)
    }
}

console.log(resuls);
