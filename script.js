// Reveal landing points when sections are clicked
document.getElementById("time").addEventListener("click", () => {
  document.getElementById("timeReveal").style.display = "block";
  document.getElementById("timeReveal").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("when").addEventListener("click", () => {
  document.getElementById("whenReveal").style.display = "block";
  document.getElementById("whenReveal").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("where").addEventListener("click", () => {
  document.getElementById("whereReveal").style.display = "block";
  document.getElementById("whereReveal").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("menu").addEventListener("click", () => {
  document.getElementById("menuReveal").style.display = "block";
  document.getElementById("menuReveal").scrollIntoView({ behavior: "smooth" });
});

// Final reveal when button is clicked
document.getElementById("okBtn").addEventListener("click", () => {
  document.getElementById("finalReveal").textContent = "See you later! hahaha";
  document.getElementById("finalReveal").scrollIntoView({ behavior: "smooth" });
});