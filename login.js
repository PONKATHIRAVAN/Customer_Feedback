// document.getElementById('login').addEventListener('submit', function(e){
//     e.preventDefault();
//     const username = document.getElementById('login-username').value;
//     const password = document.getElementById('login-password').value;

//     const storedUsername = localStorage.getItem('username');
//     const storedPassword = localStorage.getItem('password');

//     if(username === storedUsername && password === storedPassword){
//         alert('Login successful!');
//     } else {
//         alert('Invalid username or password');
//     }
// });




document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const username = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value.trim();

    if (!username || !password) {
        alert("Please enter username and password");
        return;
    }

    // Demo success
    alert("Login Successful");
    window.location.href = "Home1.html";
});

