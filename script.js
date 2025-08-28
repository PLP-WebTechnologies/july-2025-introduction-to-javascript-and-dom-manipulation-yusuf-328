
let greeting = "Hello";

// DOM elements
const greetBtn = document.getElementById("greetBtn");
const greetOutput = document.getElementById("greetOutput");

// Event Listener
greetBtn.addEventListener("click", () => {
  let name = document.getElementById("username").value;

  // Conditional check
  if (name.trim() === "") {
    greetOutput.textContent = "⚠ Please enter your name!";
  } else {
    greetOutput.textContent = `${greeting}, ${name}! Welcome`;
  }
});



function addNumbers(a, b) {
  return a + b;
}

function showTotal(a, b) {
  let total = addNumbers(a, b);
  document.getElementById("totalOutput").textContent = `Total is: ${total}`;
}



const countBtn = document.getElementById("countBtn");
const countdownList = document.getElementById("countdownList");

countBtn.addEventListener("click", () => {
  countdownList.innerHTML = ""; // Clear previous

  for (let i = 5; i >= 1; i--) {
    let li = document.createElement("li");
    li.textContent = i;
    countdownList.appendChild(li);
  }

  
  let stars = 5;
  while (stars > 0) {
    console.log("*".repeat(stars));
    stars--;
  }
});




const toggleBtn = document.getElementById("toggleBtn");
const toggleText = document.getElementById("toggleText");

toggleBtn.addEventListener("click", () => {
  toggleText.classList.toggle("highlight"); // Toggle CSS class
});