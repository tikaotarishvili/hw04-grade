// grade.js - grade for a score from 0 to 100

const score = 51;
let grade;

if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else if (score >= 51) {
  grade = "E";
} else {
  grade = "F";
}

const result = score >= 51 ? "passed" : "not passed";

console.log("Score:", score);
console.log("Grade:", grade);
console.log("Result:", result);

// Switch statement
switch (grade) {
  case "A":
    console.log("Excellent!");
    break;
  case "B":
    console.log("Very good!");
    break;
  case "C":
    console.log("Good job!");
    break;
  case "D":
    console.log("Not bad!");
    break;
  case "E":
    console.log("You passed!");
    break;
  case "F":
    console.log("You failed!");
    break;
  default:
    console.log("Invalid grade!");
}
