function showSection(id) {
  document.querySelectorAll('.section').forEach(section => {
    section.classList.remove('active');
  });
  document.getElementById(id).classList.add('active');
}

// Функция создания сердечка
function createHeart(x, y) {
  const heart = document.createElement('div');
  heart.classList.add('heart');
  heart.style.left = x - 10 + 'px';
  heart.style.top = y - 10 + 'px';
  document.body.appendChild(heart);

  heart.addEventListener('animationend', () => {
    heart.remove();
  });
}

// Обработчик движения мыши
window.addEventListener('mousemove', (e) => {
  createHeart(e.clientX, e.clientY);
});