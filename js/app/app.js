// Object containing food item details
const foodItem = {
  name: "Chilli Chicken",
  price: 349.00,
  rating: 4.5,
  image: "D:\web tech\images\mango.png"
};

// Destructure object
const { name, price, rating, image } = foodItem;

// Get section element
const foodSection = document.getElementById("food-section");

// Create card dynamically
const card = document.createElement("div");
card.classList.add("card");

// Add card HTML with inline onclick functions
card.innerHTML = `
  <img src="${image}" alt="${name}">
  <h3>${name}</h3>
  <p class="price">₹${price.toFixed(2)}</p>
  <p class="rating">${rating}⭐</p>
  <div class="quantity">
    <button onclick="decreaseCount(this)">-</button>
    <span class="count">1</span>
    <button onclick="increaseCount(this)">+</button>
  </div>
  <button class="submit">Submit</button>
`;

// Append card to section
foodSection.appendChild(card);

// Define the increment and decrement functions (no event listeners)
function increaseCount(btn) {
  const countElement = btn.parentElement.querySelector(".count");
  let value = parseInt(countElement.textContent);
  value++;
  countElement.textContent = value;
}

function decreaseCount(btn) {
  const countElement = btn.parentElement.querySelector(".count");
  let value = parseInt(countElement.textContent);
  if (value > 1) {
    value--;
    countElement.textContent = value;
  }
}
