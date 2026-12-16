const form = document.getElementById('updates-form');
const status = document.getElementById('notify-status');
const submitButton = form.querySelector('button[type="submit"]');

function showStatus(message, state) {
  status.hidden = false;
  status.textContent = message;
  status.dataset.state = state;
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  // Netlify removes this attribute when it registers the static form at deploy time.
  // A local or unprocessed static copy must never claim it saved a subscription.
  if (form.hasAttribute('data-netlify')) {
    showStatus('Email signups are not active on this preview. No email was saved.', 'notice');
    return;
  }

  if (!form.reportValidity() || submitButton.disabled) return;

  const data = new FormData(form);
  if (data.get('bot-field')) return;

  const body = new URLSearchParams(data);
  body.set('form-name', form.name);
  body.set('email', String(data.get('email')).trim());
  submitButton.disabled = true;
  submitButton.textContent = 'Subscribing…';
  showStatus('Submitting your signup…', 'notice');

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
    });

    if (!response.ok) throw new Error('Submission failed');

    form.reset();
    showStatus('Thank you! Your signup was submitted. Stay tuned for RMD updates.', 'success');
  } catch {
    showStatus('We could not submit your signup. Please try again.', 'error');
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Notify me';
  }
});
