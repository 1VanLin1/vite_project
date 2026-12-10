import './style.css'

const card = document.querySelector('.card')

card.addEventListener('click', () => {
  card.classList.toggle('card-check')
})
