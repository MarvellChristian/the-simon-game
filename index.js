let start = false;
let cpuTurn = false;
let level = 0;
let cpuClickList = [];
let userClickList = [];
const gameButton = document.querySelectorAll('.button');
const lvl = document.getElementById('level');

window.onload = gameLevel();

const ctrlBtn = document.getElementById('controlBtn');
ctrlBtn.textContent = btnText();

ctrlBtn.addEventListener('click', () => {
  start = !start;
  ctrlBtn.textContent = btnText();

  if (start) {
    level++;
    gameLevel();
    startGame();
  } else {
    resetGame();
  }
});

gameButton.forEach(button => {
  button.addEventListener('click', buttonClick);
});

function buttonClick (event) {
  let button = event.currentTarget;

  button.classList.add('clicked');
  button.classList.remove('shadow');

  setTimeout(() => {
    button.classList.add('shadow');
    button.classList.remove('clicked');
  }, 75);
}

function btnText () {
  return !start ? 'START' : 'QUIT';
}

function gameLevel () {
  return lvl.textContent = level;
}

function startGame () {
  cpuTurn = true;
  let index = 0;
  let randomNum = Math.floor(Math.random() * 4);

  userClickList = [];
  cpuClickList.push(randomNum);

  const clickInterval = setInterval(() => {
    cpuBtnClick(cpuClickList[index]);
    index++;

    if (index === level) {
      clearInterval(clickInterval);
      cpuTurn = false;
    }
  }, 500);

}

function cpuBtnClick (num) {
  let btn = gameButton[num];
  buttonClick({ currentTarget: btn });
}

function validateUserClick (event) {
  if (level === 0 || cpuTurn) { return }

  let btnValue = event.target.dataset.value;
  userClickList.push(btnValue);

  let currIndex = userClickList.length - 1;
  if (cpuClickList[currIndex] !== parseInt(userClickList[currIndex])) {
    resetGame();
    alert('You lost! Wrong button clicked.');
  } else if (userClickList.length === cpuClickList.length) {
    level++;
    gameLevel();
    startGame();
  }
}

function resetGame () {
  start = false;
  level = 0;
  cpuClickList = [];
  userClickList = [];
  ctrlBtn.textContent = btnText();
  gameLevel();
}
