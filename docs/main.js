console.log("main.js");
(() => {
  console.log("Here we are!");
  window.addEventListener("load", (event) => {
    const firstNumberInput = document.getElementById("firstNumber");
    const secondNumberInput = document.getElementById("secondNumber");
    const operatorSelect = document.getElementById("operator");
    const productSpan = document.getElementById("product");

        const update = () => {
            product.innerHTML = parseFloat( multiplier.value ) * parseFloat( multiplicand.value );
        };

        multiplier.addEventListener("input", update);
        multiplicand.addEventListener("input", update);
    });      
})();
