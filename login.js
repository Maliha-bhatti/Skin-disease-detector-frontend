document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  // Simple static login credentials (you can change these)
  if (username === "admin" && password === "12345") {
    localStorage.setItem("isLoggedIn", "true");
    window.location.href = "index.html"; // Redirect to homepage
  } else {
    alert("Invalid username or password. Try again!");
  }
});
