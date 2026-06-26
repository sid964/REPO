/**
 * Rujal Counselling Center — Booking Form
 * Validation, Google Sheets, WhatsApp integration
 */

const GOOGLE_SHEET_WEB_APP_URL = 'PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE';

const bookingForm = document.getElementById('bookingForm');
const bookingButton = document.getElementById('bookingButton');
const bookingStatus = document.getElementById('bookingStatus');

const fields = {
  name: document.getElementById('nameInput'),
  phone: document.getElementById('phoneInput'),
  email: document.getElementById('emailInput'),
  concern: document.getElementById('concernInput'),
  mode: document.getElementById('modeInput'),
  date: document.getElementById('dateInput'),
  time: document.getElementById('timeInput'),
  message: document.getElementById('messageInput'),
  consent: document.getElementById('consentInput')
};

const errors = {
  name: document.getElementById('nameError'),
  phone: document.getElementById('phoneError'),
  email: document.getElementById('emailError'),
  consent: document.getElementById('consentError')
};

/* ── Validation ── */
function validateField(field, errorEl, rules) {
  let msg = '';
  const value = field.value.trim();

  if (rules.required && !value) {
    msg = 'This field is required';
  } else if (rules.minLength && value.length < rules.minLength) {
    msg = `Must be at least ${rules.minLength} characters`;
  } else if (rules.pattern && !rules.pattern.test(value)) {
    msg = rules.patternMsg || 'Invalid format';
  }

  if (errorEl) errorEl.textContent = msg;
  if (msg) {
    field.setAttribute('aria-invalid', 'true');
  } else {
    field.removeAttribute('aria-invalid');
  }
  return !msg;
}

function validateForm() {
  const isNameValid = validateField(fields.name, errors.name, { required: true, minLength: 2 });
  const isPhoneValid = validateField(fields.phone, errors.phone, { required: true, pattern: /^[0-9+\s\-]{10,15}$/, patternMsg: 'Enter a valid 10-15 digit phone number' });
  const isEmailValid = validateField(fields.email, errors.email, { pattern: /^$|^[^\s@]+@[^\s@]+\.[^\s@]+$/, patternMsg: 'Enter a valid email address' });
  const isConsentValid = fields.consent.checked;
  if (!isConsentValid) errors.consent.textContent = 'You must agree to continue';
  else errors.consent.textContent = '';

  return isNameValid && isPhoneValid && isEmailValid && isConsentValid;
}

/* Real-time validation */
Object.keys(fields).forEach(key => {
  if (errors[key]) {
    fields[key].addEventListener('blur', () => {
      const rules = {};
      if (key === 'name') Object.assign(rules, { required: true, minLength: 2 });
      if (key === 'phone') Object.assign(rules, { required: true, pattern: /^[0-9+\s\-]{10,15}$/, patternMsg: 'Enter a valid 10-15 digit phone number' });
      if (key === 'email') Object.assign(rules, { pattern: /^$|^[^\s@]+@[^\s@]+\.[^\s@]+$/, patternMsg: 'Enter a valid email address' });
      validateField(fields[key], errors[key], rules);
    });
  }
});

/* ── WhatsApp opener ── */
function openBookingWhatsApp(booking) {
  const text =
`Hello, my name is ${booking.name}. I would like to book a counselling session.

Phone: ${booking.phone}
Email: ${booking.email || 'Not provided'}
Concern: ${booking.concern}
Preference: ${booking.mode}
Preferred date: ${booking.preferredDate}
Preferred time: ${booking.preferredTime}
Message: ${booking.message}`;

  window.open(
    `https://wa.me/918108719701?text=${encodeURIComponent(text)}`,
    '_blank',
    'noopener,noreferrer'
  );
}

/* ── Form Submit ── */
bookingForm?.addEventListener('submit', async (e) => {
  e.preventDefault();

  if (!validateForm()) {
    showToast('Please fix the errors above', 'error');
    return;
  }

  const booking = {
    submittedAt: new Date().toLocaleString('en-IN'),
    name: fields.name.value.trim(),
    phone: fields.phone.value.trim(),
    email: fields.email.value.trim() || 'Not provided',
    concern: fields.concern.value,
    mode: fields.mode.value,
    preferredDate: fields.date.value || 'Not selected',
    preferredTime: fields.time.value || 'Not selected',
    message: fields.message.value.trim() || 'No message',
    status: 'New'
  };

  bookingButton.disabled = true;
  bookingButton.classList.add('loading');
  const originalText = bookingButton.textContent;
  bookingButton.textContent = 'Saving...';
  bookingStatus.textContent = '';

  // If URL not configured, skip to WhatsApp
  if (GOOGLE_SHEET_WEB_APP_URL.includes('PASTE_YOUR')) {
    bookingStatus.textContent = 'Google Sheet not connected yet. Opening WhatsApp...';
    showToast('Opening WhatsApp...', 'info');
    openBookingWhatsApp(booking);
    bookingButton.disabled = false;
    bookingButton.classList.remove('loading');
    bookingButton.textContent = originalText;
    bookingForm.reset();
    return;
  }

  try {
    await fetch(GOOGLE_SHEET_WEB_APP_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(booking)
    });

    bookingStatus.textContent = 'Request saved. Opening WhatsApp...';
    showToast('Appointment saved! Opening WhatsApp...', 'success');
    openBookingWhatsApp(booking);
    bookingForm.reset();
  } catch (err) {
    bookingStatus.textContent = 'Could not save automatically, but WhatsApp will still open.';
    showToast('Could not save to sheet, opening WhatsApp...', 'error');
    openBookingWhatsApp(booking);
  } finally {
    bookingButton.disabled = false;
    bookingButton.classList.remove('loading');
    bookingButton.textContent = originalText;
  }
});

/* Set min date to today */
if (fields.date) {
  const today = new Date().toISOString().split('T')[0];
  fields.date.setAttribute('min', today);
}
