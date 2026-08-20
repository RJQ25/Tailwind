const toggleBtn = document.getElementById('theme-toggle');
const toggleCircle = document.getElementById('toggle-circle');
const body = document.body;

toggleBtn.addEventListener('click', () => {
  // Light to Dark
  body.classList.toggle('bg-white');
  body.classList.toggle('bg-gray-900');

  // Change lever color
  toggleBtn.classList.toggle('bg-gray-400');
  toggleBtn.classList.toggle('bg-blue-500');

  // Lever Slide Effect
  toggleCircle.classList.toggle('translate-x-0');
  toggleCircle.classList.toggle('translate-x-6');
});