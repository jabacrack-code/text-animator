const containerEl = document.querySelector(".container");
const careers = ["Youtuber", "Web developer", "Freelancer", "Instructor"];

let careerIndex = 0;
let characterIndex = 0;

function updateText() {
  containerEl.innerHTML = `<h1>I am a ${careers[careerIndex].slice(
    0,
    characterIndex
  )}</h1>`;

  characterIndex++;

  if (characterIndex > careers[careerIndex].length) {
    // move to next career after finishing typing current one
    careerIndex = (careerIndex + 1) % careers.length;
    characterIndex = 0; // reset for next word
  }

  setTimeout(updateText, 400);
}

updateText();
