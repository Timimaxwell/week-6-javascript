# Part 1: JavaScript Event Handling and Interactive Elements
document.getElementById("showMessage").addEventListener("click", function() {
  document.getElementById("output").textContent = "Hello, Deborah! You clicked the button.";
});


# Part 2: Building Interactive Elements
Light/Dark Mode Toggle
document.getElementById("toggleTheme").addEventListener("click", function() {
  document.body.classList.toggle("dark-mode");
});


Counter Button
let count = 0;
document.getElementById("counterBtn").addEventListener("click", function() {
  count++;
  document.getElementById("counterDisplay").textContent = count;
});


Collapsible FAQ Section
document.getElementById("faqQuestion").addEventListener("click", function() {
  const answer = document.getElementById("faqAnswer");
  answer.style.display = answer.style.display === "none" ? "block" : "none";
});


Simple Dropdown Menu
document.getElementById("dropdown").addEventListener("change", function(e) {
  document.getElementById("dropdownResult").textContent = `You selected: ${e.target.value}`;
});


Tabbed Interface
document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", function() {
    document.getElementById("tab1").style.display = "none";
    document.getElementById("tab2").style.display = "none";
    document.getElementById(`tab${this.dataset.tab}`).style.display = "block";
  });
});


Part 3: Form Validation with JavaScript
Sample Form
document.getElementById("signupForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const feedback = document.getElementById("formFeedback");

  if (name.length < 2) {
    feedback.textContent = "Name must be at least 2 characters.";
  } else if (!/^\S+@\S+\.\S+$/.test(email)) {
    feedback.textContent = "Please enter a valid email.";
  } else if (password.length < 6) {
    feedback.textContent = "Password must be at least 6 characters.";
  } else {
    feedback.textContent = " Form submitted successfully!";
  }
});

