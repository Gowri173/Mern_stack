//factorial of a number
for (let i = 1; i <= 5; i++) {
    let factorial = 1;
    for (let j = 1; j <= i; j++) {
        factorial *= j;
    }
    console.log(`Factorial of ${i} is ${factorial}`);
}