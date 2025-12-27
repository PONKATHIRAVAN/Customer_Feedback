// document.getElementById('register').addEventListener('submit', function(e){
//     e.preventDefault();
//     const username = document.getElementById('reg-username').value;
//     const email = document.getElementById('reg-email').value;
//     const password = document.getElementById('reg-password').value;

//     // Save user info in localStorage for demo
//     localStorage.setItem('username', username);
//     localStorage.setItem('email', email);
//     localStorage.setItem('password', password);

//     alert('Registration successful!');
//     window.location.href = 'login.html'; // redirect to login page
// });



document.getElementById("registerForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (username === "" || email === "" || password === "") {
        alert("All fields are required!");
        return;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters long.");
        return;
    }

    alert("Registration Successful!");

    // Clear form
    this.reset();
});
