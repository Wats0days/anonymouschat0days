document.getElementById('register-button').addEventListener('click', function() {
    const handleInput = document.getElementById('handle-input');
    const handle = handleInput.value.trim();

    if (handle === '') {
        alert('Please enter a handle.');
        return;
    }

    // Store the handle in local storage
    localStorage.setItem('handle', handle);

    // Redirect to the chat page
    window.location.href = 'index.html';
});
