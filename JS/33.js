//string palandrome checker using loops
function isPalindrome(str) {
    const cleanedStr = str.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
    let left = 0;
    let right = cleanedStr.length - 1;
    while (left < right) {
        if (cleanedStr[left] !== cleanedStr[right]) {
            return false;
        }
        left++;
        right--;
    }
    return true;
}
const testString = "A man, a plan, a canal: Panama";
console.log(`Is "${testString}" a palindrome? ${isPalindrome(testString)}`);