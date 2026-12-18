// Change names, prices or pictures here
const books = [
  { name: "گێلەپیاو", type: "Roman", usd: 5, iqd: 3000, img: "gelapiaw.jpg" },
  { name: "کچەی پرتەقاڵ", type: "Romance", usd: 3, iqd: 3000, img: "orange-girl.jpg" },
  { name: "The 48 Laws of Power", type: "Education", usd: 10, iqd: 17000, img: "power.jpg" },
  { name: "مێژووی کورد و کوردستان", type: "History", usd: 7, iqd: 12000, img: "kurd-history.jpg" },
  { name: "Ecstasy: 65 Days", type: "Book", usd: 5, iqd: 8000, img: "ecstasy.jpg" },
  { name: "Business Strategy", type: "Business", usd: 12, iqd: 19000, img: "business.jpg" }
];

document.getElementById("books").innerHTML = books.map(b => `
  <article class="book">
    <img src="images/${b.img}" alt="${b.name}">
    <h4 dir="auto">${b.name}</h4>
    <p>${b.type}<br>$${b.usd}<br>${b.iqd.toLocaleString("en-US")} IQD</p>
    <button class="add">Add to Cart</button>
  </article>`).join("");

// Cart counter
let count = 0;
document.querySelectorAll(".add").forEach(btn => {
  btn.addEventListener("click", () => {
    document.getElementById("count").textContent = ++count;
  });
});