const form = document.querySelector('.login-form');

form.addEventListener('submit', onFormSubmit);

function onFormSubmit(event) {
  event.preventDefault();
  const password = form.elements.password;
  const email = form.elements.email;

  if (!password.value.trim() || !email.value.trim())
    return alert('All form fields must be filled in');

  const inputsObject = {
    email: email.value.trim(),
    password: password.value.trim(),
  };
  console.log('🚀 ~ onFormSubmit ~ inputsObject:', inputsObject);

  form.reset();
}
