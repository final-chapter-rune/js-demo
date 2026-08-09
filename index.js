const btn = document.querySelector('.author-info button');
const menu = document.querySelector('.share-menu');
const authorInfo = document.querySelector('.author-info');

btn.addEventListener('click', () => {
  if (menu.style.display === 'flex') {
    menu.style.display = 'none';
  } else {
    menu.style.display = 'flex';
  }
})