// Email setup
function isValidEmail(email) {
  const regex = /\S+@\S+\.\S+/;
  return regex.test(email);
}

// Password strength checker 
function isValidPassword(password) {
   const regex = /^(?=.*\d).{8,}$/;
  return regex.test(password);
}

document.addEventListener("DOMContentLoaded", function () {
  //  LOGIN PAGE 
  const loginButton = document.getElementById("login-btn");
  if (loginButton) {
    loginButton.addEventListener("click", function () {
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      if (!isValidEmail(email)) {
        alert("Please enter a valid email address.");
        return;
      }

      if (password.length < 8) {
        alert("Password must be at least 8 characters long.");
        return;
      }

      alert("Login successful!");
      window.location.href = "dashboard.html"; 
    });
  }

  //  SIGNUP PAGE 
  const signupButton = document.getElementById("signup-btn");
  if (signupButton) {
    signupButton.addEventListener("click", function () {
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;
      const confirmPassword = document.getElementById("confirm-password").value;

      if (!isValidEmail(email)) {
        alert("Please enter a valid email address.");
        return;
      }

      if (!isValidPassword(password)) {
        alert("Password must be at least 8 characters long and include a number.");
        return;
      }

      if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
      }

      alert("Signup successful!");
      window.location.href = "login.html"; 
    });
  }

  //  DUMMY DATA
  const dummyData = {
    name: "Viro",
    referralCode: "viro2025",
    donations: "₹ 50,000",
    rewards: ["Bronze Badge", "T-Shirt", "Intern Certificate"]
  };

  if (document.getElementById("intern-name")) {
    document.getElementById("intern-name").textContent = dummyData.name;
    document.getElementById("referral-code").textContent = dummyData.referralCode;
    document.getElementById("donations").textContent = dummyData.donations;

    const rewardsList = document.getElementById("rewards-list");
    rewardsList.innerHTML = "";

    dummyData.rewards.forEach(reward => {
      const li = document.createElement("li");
      li.textContent = reward;
      rewardsList.appendChild(li);
    });
  }
});
