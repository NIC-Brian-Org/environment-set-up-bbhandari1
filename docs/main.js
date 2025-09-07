console.log("main.js");
(() => {
  console.log("Here we are!");
  window.addEventListener("load", (event) => {
    const firstNumberInput = document.getElementById("firstNumber");
    const secondNumberInput = document.getElementById("secondNumber");
    const operatorSelect = document.getElementById("operator");
    const productSpan = document.getElementById("product");

    const update = () => {
      const num1 = parseFloat(firstNumberInput.value);
      const num2 = parseFloat(secondNumberInput.value);
      const operator = operatorSelect.value;
      let calculationProduct = 0;

      switch (operator) {
        case "add":
          calculationProduct = num1 + num2;
          break;
        case "subtract":
          calculationProduct = num1 - num2;
          break;
        case "multiply":
          calculationProduct = num1 * num2;
          break;
        case "divide":
          if (num2 === 0) {
            calculationProduct = "Cannot divide by zero!";
          } else {
            calculationProduct = num1 / num2;
          }
          break;
      }
      productSpan.innerHTML = calculationProduct;
    };

    firstNumberInput.addEventListener("input", update);
    secondNumberInput.addEventListener("input", update);
    operatorSelect.addEventListener("change", update);

    update();
  });
})();
