// Select the button
const toggleBtn = document.getElementById("toggleBtn");

// Add event listener
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  // Update button text
  if (document.body.classList.contains("dark-mode")) {
    toggleBtn.textContent = "Switch to Light Mode";
  } else {
    toggleBtn.textContent = "Switch to Dark Mode";
  }
});