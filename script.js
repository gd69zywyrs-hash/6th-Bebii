function showMessage() {
    // Hide the heart and instruction
    document.querySelector('.heart').style.display = 'none';
    document.getElementById('instruction').style.display = 'none';

    // Show the message with the animation class
    const message = document.getElementById('message');
    message.classList.add('show');
}