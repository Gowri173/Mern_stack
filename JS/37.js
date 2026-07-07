//find one character count in a string
function countCharacter(str, char) {
    let count = 0;
    for (let c of str) {
        if (c === char) {
            count++;
        }
    }
    return count;
}
const testString = "Hello, world!";
const testChar = "l";
console.log(`The number of times '${testChar}' appears in "${testString}" is: ${countCharacter(testString, testChar)}`);    