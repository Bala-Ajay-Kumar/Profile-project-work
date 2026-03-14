
function clicked() {
document.getElementById("title").textContent="Welcome to JavaScript!";
document.getElementById("title").style.color="blue";
document.getElementById("title").style.textAlign="center";
document.getElementById("title2").textContent="This paragraph has been updated using JavaScript.";
document.getElementById("title2").style.fontSize="18px";
document.getElementById("title2").style.color="green";
document.getElementById("title2").style.backgroundColor="lightgray";
document.getElementById("title2").style.padding="10px";
document.getElementById("title2").style.textAlign="center";
}




const fccSentence = "freeCodeCamp is a great place to learn web development.";

console.log("Here are some examples of the includes() method:");

const hasFreeCodeCamp = fccSentence.includes("freeCodeCamp");
console.log(`fccSentence.includes("freeCodeCamp") returns ${hasFreeCodeCamp} because the word "freeCodeCamp" is in the sentence.`);

const hasJavaScript = fccSentence.includes("JavaScript");
console.log(`fccSentence.includes("JavaScript") returns ${hasJavaScript} because the word "JavaScript" is not in the sentence.`);

const hasLowercaseFCC = fccSentence.includes("freecodecamp")
console.log(`fccSentence.inclues("freecodecamp") returns ${hasLowercaseFCC}because includes is case-sensitive.`)