const form = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

form.addEventListener('submit', function (event) {
  event.preventDefault();
  resetErrors();
  let valid = true;

  if (nameInput.value.trim().length < 3) {
    showError(nameInput, 'Ingrese al menos 3 caracteres.');
    valid = false;
  }

  if (!isValidEmail(emailInput.value.trim())) {
    showError(emailInput, 'Ingrese un correo electrónico válido.');
    valid = false;
  }

  if (messageInput.value.trim().length < 10) {
    showError(messageInput, 'Escribe un mensaje con al menos 10 caracteres.');
    valid = false;
  }

  if (valid) {
    alert('Gracias por contactar a GlobalImport S.A. Nos comunicaremos pronto.');
    form.reset();
  }
});

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(input, message) {
  input.classList.add('input-error');
  const error = input.parentElement.querySelector('.error-message');
  if (error) {
    error.textContent = message;
  }
}

function resetErrors() {
  const errorMessages = document.querySelectorAll('.error-message');
  errorMessages.forEach((element) => {
    element.textContent = '';
  });
  const inputs = document.querySelectorAll('.input-error');
  inputs.forEach((input) => {
    input.classList.remove('input-error');
  });
}
