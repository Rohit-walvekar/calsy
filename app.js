const inputBox = document.getElementById("inputBox");
const buttons = document.querySelectorAll(".buttons button");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    handleInput(btn.textContent);
  });
});

document.addEventListener("keydown", (e) => {
  const key = e.key;

  if ("0123456789+-*/%.()".includes(key)) {
    handleInput(key);
  }

  if (key === "Enter") {
    e.preventDefault();
    handleInput("=");
  }

  if (key === "Backspace") {
    handleInput("DEL");
  }

  if (key === "Escape") {
    handleInput("AC");
  }
});

function handleInput(value) {
  if (value === "AC") {
    inputBox.value = "";
    return;
  }

  if (value === "DEL") {
    inputBox.value = inputBox.value.slice(0, -1);
    return;
  }

  if (value === "=") {
    try {
      inputBox.value = eval(inputBox.value);
    } catch {
      inputBox.value = "Error";
    }
    return;
  }

  // Append input
  inputBox.value += value;
}
