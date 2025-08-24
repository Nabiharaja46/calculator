const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const clearBtn = document.getElementById("clear");
const equalsBtn = document.getElementById("equals");

buttons.forEach(button => {
  if (button.hasAttribute("data-value")) {
    button.addEventListener("click", () => {
      const value = button.getAttribute("data-value");
      display.value += value;
    });
  }
});

clearBtn.addEventListener("click", () => {
  display.value = "";
});

equalsBtn.addEventListener("click", () => {
  if (display.value !== "") {
    try {
      display.value = eval(display.value);
    } catch {
      display.value = "Error";
    }
  }
});
