const app = () => {

  const loginForm = document.getElementById('welcome-form');
  const messageSection = document.getElementById('messages-section');
  const messagesList = document.getElementById('messages-list');
  const addMessageForm = document.getElementById('add-messages-form');
  const userNameInput = document.getElementById('username');
  const messageContentInput = document.getElementById('message-content');
  
  let userName = '';

  const login = (e) => {
    e.preventDefault();
    const userNameValue = userNameInput.value.trim();
    if (!userNameValue) {alert('The "login" field cannot be empty!')}
    else {
      userName = userNameValue;
      loginForm.classList.remove('show');
      messageSection.classList.add('show');
      console.log('userName: ', userName);
    }
  }

  const addMessage = (author, content) => {
    const message = document.createElement('li');
    message.classList.add('message');
    message.classList.add('message--recevied');
    if (author === userName) message.classList.add('message--self');
    message.innerHTML =
      `<h3 class="message__author">${userName === author ? 'You' : author}</h3>
      <div class="message__content">${content}</div>`;
    messagesList.appendChild(message);
  }

  const sendMessage = (e) => {
    e.preventDefault();
    const message = messageContentInput.value.trim();
    if (!message) {alert('You cannot send an empty message!')}
    else {
        addMessage(userName, message);
        messageContentInput.value = '';
    }
  }

  loginForm.addEventListener('submit', login);
  addMessageForm.addEventListener('submit', sendMessage);
}

app();