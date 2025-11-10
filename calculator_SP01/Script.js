const display = document.getElementById('display');
const container = document.querySelector('.main_container');

container.addEventListener('click', (e) => {
  if (e.target.tagName !== 'BUTTON') return;

  const value = e.target.innerText;

  console.log("button clicked:", value);
  isoperator(value)
});

function isoperator(input){
    switch(input) {
        case 'x!':
        break;
        case '(':
        break;
        case ')':
        break;
        case '%':
        break;
        case 'AC':
        break;
        case 'Inv':
        break;
        case 'sin':
        break;
        case 'In':
        break;
        case 'cos':
        break;
        case 'log':
        break;
        case '×':
        break;
        case 'e':
        break;
        case 'tan':
        break;
        case '√':
        break;
        case '-':
        break;
        case 'Ans':
        break;
        case 'EXP':
        break;
        case '.':
        break;
        case '=':
        break;
        case '+':
        break;
        default:
        appendnumber()
    }
}