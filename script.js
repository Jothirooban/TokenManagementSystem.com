function showSection(sectionId) {
  const sections = document.querySelectorAll('section');
  sections.forEach(sec => sec.classList.remove('active'));
  document.getElementById(sectionId).classList.add('active');
}

let tokenCounter = 1;
function generateToken() {
  const name = document.getElementById('userName').value.trim();
  const phone = document.getElementById('userPhone').value.trim();
  if (name && phone) {
    tokenCounter++;
    const tokenDisplay = document.getElementById('tokenDisplay');
    tokenDisplay.innerHTML = `<h3 style="color: green;">Success! Your Token: ${tokenCounter}</h3>`;
    document.getElementById('userName').value = '';
    document.getElementById('userPhone').value = '';
  } else {
    alert("Please fill in all fields");
  }
}