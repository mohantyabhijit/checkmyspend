// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Waitlist form
document.getElementById('waitlistForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const input = this.querySelector('input[type="email"]');
  const btn   = this.querySelector('button');

  btn.textContent = 'Thanks! You\'re on the list.';
  btn.disabled = true;
  input.disabled = true;
  input.value = '';
});
