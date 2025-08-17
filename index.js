document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault(); // Stop default form submission

  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const message = document.getElementById('message');

  let valid = true;

  clearErrors();

  // Name Validation
  if (name.value.trim() === '') {
    showError(name, 'Name is required');
    valid = false;
  }

  // Email Validation
  if (email.value.trim() === '') {
    showError(email, 'Email is required');
    valid = false;
  } else if (!validateEmail(email.value)) {
    showError(email, 'Email is not valid');
    valid = false;
  }

  // Message Validation
  if (message.value.trim().length < 10) {
    showError(message, 'Message must be at least 10 characters');
    valid = false;
  }

  if (valid) {
    alert('Form submitted successfully!');
    // Optionally: this.submit();
  }
});

function showError(input, message) {
  const error = input.parentElement.querySelector('.error-message');
  error.innerText = message;
  error.style.display = 'block';
  input.style.borderColor = 'red';
}

function clearErrors() {
  document.querySelectorAll('.error-message').forEach(error => {
    error.innerText = '';
    error.style.display = 'none';
  });
  document.querySelectorAll('input, textarea').forEach(field => {
    field.style.borderColor = '#ccc';
  });
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.toLowerCase());
}
