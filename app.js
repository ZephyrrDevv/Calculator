const screenDisplay = document.getElementById("display");
const btnNumbers = document.querySelectorAll(".numbers");
const btnOperators = document.querySelectorAll(".operator");
const equalTo = document.getElementById("equal");
const clearCurrent = document.getElementById("clear");
const clearAll = document.getElementById("cancel");

let firstNumber = "";
let secondNumber = "";
let operator = "";
let result = "";

btnNumbers.forEach(function (button) {
  button.addEventListener("click", () => {
    screenDisplay.textContent = screenDisplay.textContent + button.textContent;

    if (!operator) {
      firstNumber += button.textContent;
    } else {
      secondNumber += button.textContent;
    }
  });
});

btnOperators.forEach(function (button) {
  button.addEventListener("click", () => {
    operator = button.textContent;
    screenDisplay.textContent = operator;
    screenDisplay.textContent = firstNumber + operator;
  });
});

equalTo.onclick = function () {
  if (operator == "+") {
    result = +firstNumber + +secondNumber;
    screenDisplay.textContent = result;
  } else if (operator == "-") {
    result = +firstNumber - +secondNumber;
    screenDisplay.textContent = result;
  } else if (operator == "/") {
    result = +firstNumber / +secondNumber;
    screenDisplay.textContent = result;
  } else if (operator == "*") {
    result = +firstNumber * +secondNumber;
    screenDisplay.textContent = result;
  }
};

clearCurrent.onclick = function () {
  if (secondNumber !== "") {
    secondNumber = "";
    screenDisplay.textContent = firstNumber + operator;
  } else {
    firstNumber = "";
    operator = "";
    screenDisplay.textContent = "";
  }
};

clearAll.onclick = function () {
  firstNumber = "";
  secondNumber = "";
  operator = "";
  result = "";
  screenDisplay.textContent = "";
};
