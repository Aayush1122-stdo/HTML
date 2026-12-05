// Transform the house into party mode
function changeTheme() {
  document.getElementById("houseArea").style.backgroundColor = "mediumorchid";
  document.getElementById("title").style.color = "yellow";
  document.getElementById("message").textContent = "Welcome to the spooky party!";
}

// Reveal the hidden ghost
function showGhost() {
  document.getElementById("ghost").style.display = "block";
  document.getElementById("message").textContent = "Boo! You found the ghost!";
}

// Hide the ghost
function hideGhost() {
  document.getElementById("ghost").style.display = "none";
}

// Tilt the house
function rotateHouse() {
  document.getElementById("house").style.transform = "rotate(10deg)";
}

// Resize the title
function resizeTitle() {
  document.getElementById("title").style.fontSize = "45px";
}
