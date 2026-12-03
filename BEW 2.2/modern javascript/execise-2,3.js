// Exercise 1: The Passing Grade (if / else)
let score = 85;

if (score === 100) {
    console.log("Perfect Score!");
} else if (score >= 50) {
    console.log("Pass");
} else {
    console.log("Fail");
}

// Exercise 2: Counting Even Numbers (for loop + if)
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// Exercise 3: Blast Off Countdown (while loop)
let counter = 5;

while (counter > 0) {
    console.log(counter);
    counter--;
}

console.log("Blast off! 🚀");