const API = "https://localhost:44321/api";// Change to your backend URL

// ⭐ STAR RATING
let rating = 5;
document.querySelectorAll(".stars span").forEach(star => {
  star.addEventListener("click", () => {
    rating = parseInt(star.dataset.value);
    document.querySelectorAll(".stars span").forEach(s =>
      s.classList.toggle("active", parseInt(s.dataset.value) <= rating)
    );
  });
});

// 📝 SUBMIT FEEDBACK
const form = document.getElementById("feedbackForm");
if(form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const payload = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      message: document.getElementById("message").value,
      rating: rating
    };

    try {
      const res = await fetch(`${API}/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if(res.ok){
        document.getElementById("status").innerText = "Feedback submitted successfully!";
        form.reset();
        rating = 5;
        document.querySelectorAll(".stars span").forEach(s => s.classList.remove("active"));
      } else {
        document.getElementById("status").innerText = "Failed to submit feedback.";
      }
    } catch(err) {
      document.getElementById("status").innerText = "Error: " + err.message;
    }
  });
}

// 🔐 ADMIN LOGIN
const loginBtn = document.getElementById("loginBtn");
if(loginBtn) {
  loginBtn.addEventListener("click", async () => {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    try {
      const res = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      if(!res.ok) { alert("Login failed"); return; }

      const data = await res.json();
      loadAnalytics(data.token);
    } catch(err) {
      alert("Error: " + err.message);
    }

loginBtn.addEventListener("click", () => {
  const u = username.value.trim();
  const p = password.value.trim();

  if (u === "admin" && p === "1234") {
    analytics.classList.remove("hidden");
  } else {
    alert("Invalid credentials!");
  }
});

  });
}

// 📊 LOAD ANALYTICS
async function loadAnalytics(token) {
  try {
    const res = await fetch(`${API}/analytics`, {
      headers: { "Authorization": "Bearer " + token }
    });
    if(!res.ok) throw new Error("Failed to fetch analytics");

    const data = await res.json();
    document.getElementById("analytics").classList.remove("hidden");
    document.getElementById("total").innerText = "Total Feedbacks: " + data.total;
    document.getElementById("average").innerText = "Average Rating: " + data.average.toFixed(1);
  } catch(err) {
    alert("Error: " + err.message);
  }
}
