// 1. Data
const letters = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
];

const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

const symbols = [
  "~",
  "`",
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  "_",
  "-",
  "+",
  "=",
  "{",
  "[",
  "}",
  "]",
  ",",
  "|",
  ":",
  ";",
  "<",
  ">",
  ".",
  "?",
  "/",
];

// 2. DOM references
const passwordOneEl = document.querySelector("#rectangle-one");
const passwordTwoEl = document.querySelector("#rectangle-two");
const lengthInputEl = document.querySelector("#password-length");
const generateBtnEl = document.querySelector("#generate-btn");
const numbersInputEl = document.querySelector("#include-numbers");
const symbolsInputEl = document.querySelector("#include-symbols");

// 3. Functions
function getCharacterPool() {
  let pool = letters;

  if (numbersInputEl.checked) {
    pool = pool.concat(numbers);
  }

  if (symbolsInputEl.checked) {
    pool = pool.concat(symbols);
  }

  return pool;
}

function createPassword(length, pool) {
  let password = "";

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * pool.length);
    password += pool[randomIndex];
  }

  return password;
}

function renderPasswords() {
  const length = Number(lengthInputEl.value);
  const pool = getCharacterPool();
  const passwordOne = createPassword(length, pool);
  const passwordTwo = createPassword(length, pool);

  passwordOneEl.textContent = passwordOne;
  passwordTwoEl.textContent = passwordTwo;
}

function copyPassword(event) {
  const password = event.currentTarget.textContent;
  navigator.clipboard.writeText(password);
}

// 4. Wiring
generateBtnEl.addEventListener("click", renderPasswords);
passwordOneEl.addEventListener("click", copyPassword);
passwordTwoEl.addEventListener("click", copyPassword);
