// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Waitlist form
document.getElementById('waitlistForm').addEventListener('submit', async function (e) {
  e.preventDefault();
  const input = this.querySelector('input[type="email"]');
  const btn   = this.querySelector('button');

  btn.textContent = 'Joining...';
  btn.disabled = true;
  input.disabled = true;

  try {
    const res = await fetch('/api/waitlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: input.value.trim() }),
    });
    if (!res.ok) throw new Error();
    btn.textContent = "Thanks! You're on the list.";
    input.value = '';
  } catch {
    btn.textContent = 'Something went wrong. Try again.';
    btn.disabled = false;
    input.disabled = false;
  }
});
