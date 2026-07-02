//count words using loops
function countWords(str) {
    let count = 0;
    let inWord = false;
    for (let char of str) {
        if (char !== " ") {
            if (!inWord) {
                count++;
                inWord = true;
            }
        } else {
            inWord = false;
        }
    }
    return count;
}
const testString = "Hello, world!";
console.log(`The number of words in "${testString}" is: ${countWords(testString)}`);