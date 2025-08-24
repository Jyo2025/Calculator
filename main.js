const display = document.getElementById('display');

function appendValue(val) {
  if (display.innerText === '0') {
    display.innerText = val;
  } else {
    display.innerText += val;
  }
}

function clearDisplay() {
  display.innerText = '0';
}

function deleteLast() {
  if (display.innerText.length > 1) {
    display.innerText = display.innerText.slice(0, -1);
  } else {
    display.innerText = '0';
  }
}

function calculate() {
  try {
    display.innerText = eval(display.innerText);
  } catch {
    display.innerText = 'Error';
  }
}

// Keyboard support
document.addEventListener("keydown", (e) => {
  const allowed = "0123456789+-*/().";
  if (allowed.includes(e.key)) appendValue(e.key);
  else if (e.key === "Enter") calculate();
  else if (e.key === "Backspace") deleteLast();
});
