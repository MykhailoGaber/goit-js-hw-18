const counterValue = 0;

const decrementBtn = document.querySelector('button[data-action="decrement"]');
const valueSpan = document.querySelector("#value");
const incrementBtn = document.querySelector('button[data-action="increment"]');

const increment = () => {
  counterValue += 1;
  valueSpan.textContent = counterValue;
};

const decrement = () => {
  counterValue -= 1;
  valueSpan.textContent = counterValue;
};

incrementBtn.addEventListener("click", increment);
decrementBtn.addEventListener("click", decrement);
