// Reads both inputs, applies the chosen operation and shows the answer
function calculate(operator) {
  const first = document.getElementById("a").value;
  const second = document.getElementById("b").value;
  const output = document.getElementById("result");

  if (first === "" || second === "") {
    output.textContent = "Please enter both numbers";
    return;
  }
  const x = Number(first);   // convert text to number
  const y = Number(second);

  if (operator === "/" && y === 0) {
    output.textContent = "Cannot divide by zero";
    return;
  }
  let answer;
  if (operator === "+") answer = x + y;
  else if (operator === "-") answer = x - y;
  else if (operator === "*") answer = x * y;
  else answer = x / y;

  output.textContent = "Result: " + answer;
}
