let score = 0;

let answer1 = prompt("What is 2 + 2?");
if (answer1 === "4") {
   score++;
}

let answer2 = prompt("What is 2 + 3");
if (answer2 === "5") {
  score++; 
}

let answer3 = prompt("What is 3 + 4")
if (answer3 ==="7") {
  score++;
}

console.log("Final score:", score);

if (score === 0) {
console.log("You got 0 questions correctly")
}
else if (score === 3) {
  console.log("Perfect score!")
}
else {
  console.log("You got some right!")
}