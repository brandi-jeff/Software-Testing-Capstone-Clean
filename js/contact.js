const form = document.getElementById('contact-form');
const successMsg = document.getElementById('form-success');

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateFullName(name, minLast) {
  const parts = name.split(/\s+/);
  const letters = (s) => (s.match(/\p{L}/gu) || []).length;
  return parts.length >= 2 && letters(parts[0]) >= 2 && letters(parts[parts.length - 1]) >= minLast;
}

function setError(fieldId, errorId, message) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);
  field.classList.add('error');
  error.textContent = message;
}

function clearError(fieldId, errorId) {
  const field = document.getElementById(fieldId);
  const error = document.getElementById(errorId);
  field.classList.remove('error');
  error.textContent = '';
}

// One rule per field. Returns an error message, or '' if the value is valid.
const validators = {
  name(value) {
    if (!value) return 'Please enter your full name.';
    if (!validateFullName(value, 2)) return 'Please enter your first and last name (at least 2 letters each).';
    return '';
  },
  email(value) {
    if (!value) return 'Please enter your email address.';
    if (!validateEmail(value)) return 'Please enter a valid email address.';
    return '';
  },
  subject(value) {
    return value ? '' : 'Please select a subject.';
  },
  message(value) {
    return value ? '' : 'Please write a message before submitting.';
  }
};

function validateField(id) {
  const field = document.getElementById(id);
  const value = field.value.trim();
  clearError(id, id + '-error');
  const message = validators[id](value);
  if (message) {
    setError(id, id + '-error', message);
    return false;
  }
  return true;
}

if (form) {
  // Validate when the user leaves a field
  Object.keys(validators).forEach((id) => {
    document.getElementById(id).addEventListener('blur', () => validateField(id));
  });
  // A dropdown should also validate the moment a choice is made
  document.getElementById('subject').addEventListener('change', () => validateField('subject'));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // map (not every) so ALL fields get checked and show their errors
    const results = Object.keys(validators).map(validateField);
    if (results.every(Boolean)) {
      form.style.display = 'none';
      successMsg.style.display = 'block';
    }
  });
}