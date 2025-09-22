document.getElementById('login-btn').addEventListener('click', function () {
    // Create and display a login popup
    let loginPopup = document.createElement('div');
    loginPopup.id = 'login-form-container';
    loginPopup.innerHTML = `
        <div id="login-form">
            <h2>Login</h2>
            <label for="username">Username:</label>
            <input type="text" id="username">
            <label for="password">Password:</label>
            <input type="password" id="password">
            <button id="submit-login">Login</button>
            <button id="close-login">Close</button>
            <p id="login-message" style="color: red;"></p>
        </div>
    `;
    document.body.appendChild(loginPopup);

    // Handle the close button
    document.getElementById('close-login').addEventListener('click', function () {
        document.body.removeChild(loginPopup);
    });

    // Handle the login submission
    document.getElementById('submit-login').addEventListener('click', function () {
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();
        const message = document.getElementById('login-message');

        // Validate inputs
        if (username === '' || password === '') {
            message.textContent = 'Please fill in all fields.';
            return;
        }

        // Send AJAX request to the server
        fetch('/space/js/login.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    alert('Login successful!');
                    document.body.removeChild(loginPopup);
                    // Redirect to another page or update the UI as needed
                } else {
                    message.textContent = data.message;
                }
            })
            .catch(error => {
                console.error('Error:', error);
                message.textContent = 'An error occurred. Please try again.';
            });
    });
});


// JavaScript for handling mobile hamburger menu
document.querySelector(".hamburger").addEventListener("click", function() {
    document.querySelector(".navbar").classList.toggle("active");
});
