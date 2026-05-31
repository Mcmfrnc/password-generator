const lengthInput = document.getElementById('length');
const numbersCheckbox = document.getElementById('include-numbers');
const symbolsCheckbox = document.getElementById('include-symbols');
const generateButton = document.getElementById('generate-btn');
const copyButton = document.getElementById('copy-btn');
const output = document.getElementById('password-output');

const letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
const numbers = '0123456789';
const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

function generatePassword() {
  let characters = letters;

  if (numbersCheckbox.checked) characters += numbers;
  if (symbolsCheckbox.checked) characters += symbols;

  const length = Number(lengthInput.value);
  let password = '';

  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    password += characters[randomIndex];
  }

  output.value = password;
}

generateButton.addEventListener('click', generatePassword);

copyButton.addEventListener('click', async () => {
  if (!output.value) return;

  await navigator.clipboard.writeText(output.value);
  copyButton.textContent = 'Copied!';

  setTimeout(() => {
    copyButton.textContent = 'Copy';
  }, 1200);
});

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "☀️ Light Mode";
    localStorage.setItem("theme", "dark");
  } else {
    themeToggle.textContent = "🌙 Dark Mode";
    localStorage.setItem("theme", "light");
  }
});

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "☀️ Light Mode";
}
