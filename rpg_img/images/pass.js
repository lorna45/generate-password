const passwordEl = document.getElementById('password');
const lengthEl = document.getElementById('length');
const lengthValueEl = document.getElementById('length-value');
const lowercaseEl = document.getElementById('lowercase');
const uppercaseEl = document.getElementById('uppercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateBtn = document.getElementById('generate');
const copyBtn = document.getElementById('copy-btn');
const browserInfoEl = document.getElementById('browser-info');

const LOWERCASE_CHARS = 'abcdefghijklmnopqrstuvwxyz';
const UPPERCASE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const NUMBERS_CHARS = '0123456789';
const SYMBOLS_CHARS = '!@#$%^&*()-_=+[]{};:,.<>?';

function updateLengthValue() {
  lengthValueEl.textContent = lengthEl.value;
}

function getBrowserDefaults() {
  const ua = navigator.userAgent;
  const defaults = {
    length: 16,
    lowercase: true,
    uppercase: true,
    numbers: true,
    symbols: true,
    browserName: 'Your browser',
  };

  if (/Edg\//.test(ua)) {
    defaults.length = 18;
    defaults.browserName = 'Microsoft Edge';
  } else if (/Chrome\//.test(ua) && !/Edg\//.test(ua) && !/OPR\//.test(ua)) {
    defaults.length = 18;
    defaults.browserName = 'Google Chrome';
  } else if (/Firefox\//.test(ua)) {
    defaults.length = 16;
    defaults.browserName = 'Mozilla Firefox';
  } else if (/Safari\//.test(ua) && !/Chrome\//.test(ua)) {
    defaults.length = 14;
    defaults.symbols = false;
    defaults.browserName = 'Safari';
  } else {
    defaults.browserName = 'Your browser';
  }

  return defaults;
}

function applyBrowserDefaults() {
  const defaults = getBrowserDefaults();
  lengthEl.value = defaults.length;
  lowercaseEl.checked = defaults.lowercase;
  uppercaseEl.checked = defaults.uppercase;
  numbersEl.checked = defaults.numbers;
  symbolsEl.checked = defaults.symbols;
  updateLengthValue();
  browserInfoEl.textContent = `Password settings updated for ${defaults.browserName}.`;
}

function generatePassword() {
  const length = Number(lengthEl.value);
  let availableChars = '';

  if (lowercaseEl.checked) {
    availableChars += LOWERCASE_CHARS;
  }
  if (uppercaseEl.checked) {
    availableChars += UPPERCASE_CHARS;
  }
  if (numbersEl.checked) {
    availableChars += NUMBERS_CHARS;
  }
  if (symbolsEl.checked) {
    availableChars += SYMBOLS_CHARS;
  }

  if (!availableChars) {
    return 'Choose at least one character type';
  }

  return Array.from({ length }, () => availableChars[Math.floor(Math.random() * availableChars.length)]).join('');
}

function showPassword() {
  passwordEl.value = generatePassword();
}

function copyPassword() {
  if (!passwordEl.value) {
    return;
  }

  navigator.clipboard.writeText(passwordEl.value)
    .then(() => {
      browserInfoEl.textContent = 'Password copied to clipboard!';
    })
    .catch(() => {
      browserInfoEl.textContent = 'Copy failed. Please select and copy manually.';
    });
}

lengthEl.addEventListener('input', updateLengthValue);
generateBtn.addEventListener('click', showPassword);
copyBtn.addEventListener('click', copyPassword);

window.addEventListener('DOMContentLoaded', () => {
  applyBrowserDefaults();
  showPassword();
});