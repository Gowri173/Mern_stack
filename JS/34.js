//count vowels in a string
function countVowels(str) {
    const vowels = "aeiouAEIOU";
    let count = 0;
    for (let char of str) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
}
const testString = "Hello, world!";
console.log(`The number of vowels in "${testString}" is: ${countVowels(testString)}`);