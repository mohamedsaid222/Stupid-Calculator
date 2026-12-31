const display = document.querySelector('#display');
const buttons = document.querySelectorAll('button');
let emptyTimer = null;

function sanitizeExpression(expr) {
  return expr
    .replace(/÷/g, '/')
    .replace(/×/g, '*')
    .replace(/−/g, '-');
}

buttons.forEach((item) => {
  item.onclick = () => {
    clearTimeout(emptyTimer);

    if (item.id === 'clear') {
      display.innerText = '';
    } else if (item.id === 'backspace') {
      const current = display.innerText.toString();
      display.innerText = current.slice(0, -1);
    } else if (item.id === 'equal') {
      const raw = display.innerText.trim();

      if (raw === '') {
        display.innerText = 'Empty!';
        emptyTimer = setTimeout(() => {
          if (display.innerText === 'Empty!') {
            display.innerText = '';
          }
        }, 2000);
        return;
      }

      const expr = sanitizeExpression(raw);

      // السماح بالأرقام والعمليات الحسابية والأقواس والنقطة فقط
      if (!/^[0-9+\-*/().\s]+$/.test(expr)) {
        display.innerText = 'Error';
        return;
      }

      try {
        const result = Function(`"use strict"; return (${expr});`)();

        if (typeof result !== 'number' || Number.isNaN(result)) {
          display.innerText = 'Undefined';
        } else if (!Number.isFinite(result)) {
          display.innerText = 'Cannot divide by 0';
        } else {
          display.innerText = String(result);
        }
      } catch {
        display.innerText = 'Error';
      }
    } else {
      if (display.innerText === 'Empty!' || display.innerText === 'Error' || display.innerText === 'Cannot divide by 0' || display.innerText === 'Undefined') {
        display.innerText = '';
      }
      display.innerText += item.id;
    }
  };
});

const themeToggleBtn = document.querySelector('.theme-toggler');
const calculator = document.querySelector('.calculator');
let isDark = true;

themeToggleBtn.onclick = () => {
  calculator.classList.toggle('dark');
  themeToggleBtn.classList.toggle('active');
  isDark = !isDark;
};
