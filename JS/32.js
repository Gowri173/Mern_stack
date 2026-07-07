//reverse a string using loops
function reverseString(str) {
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}
const originalString = "Hello, world!";
const reversedString = reverseString(originalString);
console.log(`The original string is: ${originalString}`);
console.log(`The reversed string is: ${reversedString}`);