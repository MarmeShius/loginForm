document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault(); // stop page reload

  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value;
  let message = document.getElementById("message");

  // ---- Email check ----
  if (email === "") {
    message.textContent = "Enter an Email.";
    message.style.color = "red";
    return; // stop here if email is empty
  }

  // ---- Password check ----
  if (password === "") {
    message.textContent = "Enter a password.";
    message.style.color = "red";
    return; // stop here if password empty
  }

  if (password.length < 5) {
    message.textContent = "Password must be at least 5 characters.";
    message.style.color = "red";
    return;
  }

  // ---- Very simple login check ----
  if (email === "hamim@678gmail.com" && password === "12345") {
    message.style.color = "green";
    message.textContent = "Login successful!";
    alert("Login Successful");
  } else {
    message.style.color = "red";
    message.textContent = "Invalid email or password.";
    alert("Invalid Email or Password.");
  }
});

