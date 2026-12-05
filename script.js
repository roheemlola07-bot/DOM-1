// Outer wrapper of ONE product (the inner .card-body is ignored on purpose)
const ITEM = ".list-products > .card-body";
const totalEl = document.querySelector(".total");

// Extract a number from text like "100 $"
const toNumber = (text) => parseFloat(text.replace(/[^0-9.]/g, "")) || 0;

// Recalculate the total: sum of (unit price x quantity) for every item still in the cart
function updateTotal() {
  let total = 0;

  document.querySelectorAll(ITEM).forEach((item) => {
    const price = toNumber(item.querySelector(".unit-price").textContent);
    const qty = toNumber(item.querySelector(".quantity").textContent);
    total += price * qty;
  });

  totalEl.textContent = `${total} $`;
}

document.querySelectorAll(ITEM).forEach((item) => {
  const qtyEl = item.querySelector(".quantity");
  const plusBtn = item.querySelector(".fa-plus-circle");
  const minusBtn = item.querySelector(".fa-minus-circle");
  const trashBtn = item.querySelector(".fa-trash-alt");
  const heartBtn = item.querySelector(".fa-heart");

  // 1. Increase quantity
  plusBtn.addEventListener("click", () => {
    qtyEl.textContent = Number(qtyEl.textContent) + 1;
    updateTotal();
  });

  // 1. Decrease quantity (never below 0)
  minusBtn.addEventListener("click", () => {
    const current = Number(qtyEl.textContent);
    if (current > 0) {
      qtyEl.textContent = current - 1;
      updateTotal();
    }
  });

  // 2. Delete the item
  trashBtn.addEventListener("click", () => {
    item.remove();
    updateTotal();
  });

  // 3. Like / unlike (color handled by .liked in the CSS)
  heartBtn.addEventListener("click", () => {
    heartBtn.classList.toggle("liked");
  });
});

// Initial total
updateTotal();