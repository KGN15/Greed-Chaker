let userInput = document.getElementById("inputField");
let inputBtn = document.getElementById("inputBtn");
let userOutput = document.getElementById("userOutput");

function getGrade() {
  let marks = Number(userInput.value);
  userOutput.className = "UserOutput"; // reset glow

  if (marks >= 80 && marks <= 100) {
    userOutput.innerHTML = "Grade: A+ 🌟<br>Outstanding! You're truly a genius! 💪🔥";
    userOutput.classList.add("gradeAplus");
  } else if (marks >= 75 && marks <= 79) {
    userOutput.innerHTML = "Grade: A <br>Excellent work! Just a little more effort and you’ll be on top! 💥";
    userOutput.classList.add("gradeA");
  } else if (marks >= 70 && marks <= 74) {
    userOutput.innerHTML = "Grade: A-<br>Great job! A bit more focus and you'll shine even brighter! 🚀";
    userOutput.classList.add("gradeA");
  } else if (marks >= 65 && marks <= 69) {
    userOutput.innerHTML = "Grade: B+<br>You're doing well 👍 Keep pushing forward!";
    userOutput.classList.add("gradeB");
  } else if (marks >= 60 && marks <= 64) {
    userOutput.innerHTML = "Grade: B<br>Not bad! A little more hard work can make you amazing! 💪";
    userOutput.classList.add("gradeB");
  } else if (marks >= 55 && marks <= 59) {
    userOutput.innerHTML = "Grade: B-<br>You're close! Don’t give up, keep trying! 🔥";
    userOutput.classList.add("gradeB");
  } else if (marks >= 50 && marks <= 54) {
    userOutput.innerHTML = "Grade: C+<br>You passed! Now it’s time to level up! 🚀";
    userOutput.classList.add("gradeC");
  } else if (marks >= 45 && marks <= 49) {
    userOutput.innerHTML = "Grade: C<br>Keep trying — success is near! 💡";
    userOutput.classList.add("gradeC");
  } else if (marks >= 40 && marks <= 44) {
    userOutput.innerHTML = "Grade: D<br>Just a little more focus and you can do it! 💫";
    userOutput.classList.add("gradeD");
  } else if (marks >= 0 && marks <= 39) {
    userOutput.innerHTML = "Grade: F<br>Failure isn’t the end — it’s the start of learning! Get up and try again 💥";
    userOutput.classList.add("gradeF");
  } else {
    userOutput.innerHTML = "Invalid marks!";
  }
}

inputBtn.addEventListener("click", getGrade);

userInput.addEventListener("keydown", function(event){
  if(event.key === "Enter"){
    getGrade();
  }
})