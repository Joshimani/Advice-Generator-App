// select elements
const adviceId = document.getElementById("advice-id");
const adviceText = document.querySelector(".advice-text");
const newAdviceButton = document.getElementById("new-advice-button");

// function to fetch advice from API
async function fetchAdvice() {
  const response = await fetch("https://api.adviceslip.com/advice", {
    cache: "no-cache",
  });
  const data = await response.json();
  return data.slip;
}
// function to update advice in the DOM
async function updateAdvice() {
  const slip = await fetchAdvice();
  adviceId.textContent = `ADVICE #${slip.id}`;
  adviceText.textContent = `"${slip.advice}"`;
}
// event listener for button click
newAdviceButton.addEventListener("click", updateAdvice);
updateAdvice();
