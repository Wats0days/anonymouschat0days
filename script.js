document.addEventListener('DOMContentLoaded', function() {
    const handle = localStorage.getItem('handle');

    if (!handle) {
        // Redirect to the registration page if no handle is found
        window.location.href = 'register.html';
    }

    const messageInput = document.getElementById('message-input');
    const chatBox = document.getElementById('chat-box');

    messageInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            const message = messageInput.value.trim();

            if (message === '') {
                alert('Please enter a message.');
                return;
            }

            const messageElement = document.createElement('div');
            messageElement.classList.add('message');

            const handleElement = document.createElement('span');
            handleElement.classList.add('handle');
            handleElement.textContent = handle + ': ';

            const messageTextElement = document.createElement('span');
            messageTextElement.textContent = message;

            messageElement.appendChild(handleElement);
            messageElement.appendChild(messageTextElement);

            chatBox.appendChild(messageElement);

            // Clear the message input field
            messageInput.value = '';

            // Scroll to the bottom of the chat box
            chatBox.scrollTop = chatBox.scrollHeight;
        }
    });
});
