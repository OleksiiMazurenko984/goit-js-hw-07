const inputField = document.querySelector('input#name-input');
inputField.addEventListener('input', onFieldInput);

function onFieldInput() {
  const output = document.querySelector('#name-output');
  if (inputField.value.trim() === '') return (output.textContent = 'Anonymous');

  output.textContent = inputField.value.trim();
}
