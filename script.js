const display = document.getElementById('display');
const keys = document.querySelector('.keys');

let current = '0'; 
let previous = null; 
let operator = null;   
let overwrite = false;  

function updateDisplay() {
  display.textContent = current;
}

function inputNumber(num) {
  if (overwrite) {
    current = num === '.' ? '0.' : num;
    overwrite = false;
    return;
  }
  if (num === '.' && current.includes('.')) return;
  if (current === '0' && num !== '.') current = num;
  else current = current + num;
}

function handleOperator(nextOp) {
  if (operator && !overwrite) {
    compute();
  }
  operator = nextOp;
  previous = current;
  overwrite = true;
}

function compute() {
  if (!operator || previous === null) return;
  const a = parseFloat(previous);
  const b = parseFloat(current);
  let result = 0;
  switch (operator) {
    case 'add': result = a + b; break;
    case 'subtract': result = a - b; break;
    case 'multiply': result = a * b; break;
    case 'divide': 
      result = b === 0 ? 'Erro' : a / b;
      break;
  }
  current = String(roundResult(result));
  operator = null;
  previous = null;
  overwrite = true;
}

function roundResult(value) {
  if (typeof value === 'number') {
    return Math.round(value * 1e12) / 1e12;
  }
  return value;
}

function clearAll() {
  current = '0';
  previous = null;
  operator = null;
  overwrite = false;
}

function backspace() {
  if (overwrite) {
    current = '0';
    overwrite = false;
    return;
  }
  if (current.length === 1) {
    current = '0';
  } else {
    current = current.slice(0, -1);
    if (current === '-' || current === '-0') current = '0';
  }
}

function percent() {
  let x = parseFloat(current);
  if (isNaN(x)) return;
  x = x / 100;
  current = String(roundResult(x));
  overwrite = true;
}

keys.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;

  if (btn.dataset.number !== undefined) {
    inputNumber(btn.dataset.number);
    updateDisplay();
    return;
  }

  const action = btn.dataset.action;
  switch (action) {
    case 'clear': clearAll(); break;
    case 'back': backspace(); break;
    case 'percent': percent(); break;
    case 'add': handleOperator('add'); break;
    case 'subtract': handleOperator('subtract'); break;
    case 'multiply': handleOperator('multiply'); break;
    case 'divide': handleOperator('divide'); break;
    case 'equals': compute(); break;
  }
  updateDisplay();
});

window.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') {
    inputNumber(e.key);
    updateDisplay();
    return;
  }
  if (e.key === '.') {
    inputNumber('.');
    updateDisplay();
    return;
  }
  if (e.key === 'Enter' || e.key === '=') {
    compute(); updateDisplay(); return;
  }
  if (e.key === 'Backspace') {
    backspace(); updateDisplay(); return;
  }
  if (e.key === 'Escape') {
    clearAll(); updateDisplay(); return;
  }
  if (e.key === '+') { handleOperator('add'); updateDisplay(); return; }
  if (e.key === '-') { handleOperator('subtract'); updateDisplay(); return; }
  if (e.key === '*' || e.key === 'x') { handleOperator('multiply'); updateDisplay(); return; }
  if (e.key === '/') { handleOperator('divide'); updateDisplay(); return; }
  if (e.key === '%') { percent(); updateDisplay(); return; }
});

updateDisplay();
