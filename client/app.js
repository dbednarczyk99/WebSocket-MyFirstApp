// Pobranie potrzebnych elementów z DOM
const loginForm = document.getElementById('welcome-form');
const messageSection = document.getElementById('messages-section');
const messagesList = document.getElementById('messages-list');
const addMessageForm = document.getElementById('add-messages-form');
const userNameInput = document.getElementById('username');
const messageContentInput = document.getElementById('message-content');

// Inicjalizacja zmiennych/stałych globalnych
const socket = io();
let userName = '';

// Deklaracja funkcji
const login = (e) => {
  e.preventDefault();
  const userNameValue = userNameInput.value.trim();
  if (!userNameValue) {alert('The "login" field cannot be empty!')}
  else {
    userName = userNameValue;
    loginForm.classList.remove('show');
    messageSection.classList.add('show');
    socket.emit('join', userName);
    console.log('userName: ', userName);
  }
}

const addMessage = (author, content, customClass) => {
  console 
  const message = document.createElement('li');
  message.classList.add('message');
  message.classList.add('message--recevied');
  if (author === userName) message.classList.add('message--self');
  message.innerHTML =
    `<h3 class="message__author">${userName === author ? 'You' : author}</h3>
    <div class="${customClass === 'bot' ? 'bot message__content' : 'message__content'}"><p>${content}</p></div>`;
  messagesList.appendChild(message);
}

const sendMessage = (e) => {
  e.preventDefault();
  const message = messageContentInput.value.trim();
  if (!message.length) {alert('You cannot send an empty message!')}
  else {
      addMessage(userName, message);
      socket.emit('message', {author: userName, content: message});
      messageContentInput.value = '';
  }
}

// Inicjalizacja aplikacji
const app = () => {

  loginForm.addEventListener('submit', login);
  addMessageForm.addEventListener('submit', sendMessage);
  socket.on('message', ({ author, content, customClass}) => addMessage(author, content, customClass));

}
app();