
const subscription = document.getElementById("subscription");
const quantity = document.getElementById("quantity");
const totalPrice = document.getElementById("totalPrice");

const decrease = document.getElementById("decrease");
const increase = document.getElementById("increase");

function updateTotal() {
  const price = Number(subscription.value);
  let qty = Number(quantity.value);

  qty = Math.max(1, Math.min(10, qty || 1));
  quantity.value = qty;

  totalPrice.textContent = "$" + (price * qty).toFixed(2);
}

subscription.addEventListener("change", updateTotal);
quantity.addEventListener("input", updateTotal);

decrease.addEventListener("click", () => {
  quantity.value = Math.max(1, Number(quantity.value) - 1);
  updateTotal();
});

increase.addEventListener("click", () => {
  quantity.value = Math.min(10, Number(quantity.value) + 1);
  updateTotal();
});

// Product information tabs
const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(item => item.classList.remove("active"));
    contents.forEach(item => item.classList.remove("active"));

    tab.classList.add("active");

    const selected = document.getElementById(
      tab.dataset.tab
    );

    if (selected) {
      selected.classList.add("active");
    }
  });
});

// Demo cart and purchase preview
document.getElementById("addToCart").addEventListener("click", () => {
  alert("Demo: Product added to cart preview. Real cart functionality will be connected later.");
});

document.getElementById("buyNow").addEventListener("click", () => {
  alert("This is a purchase preview. No payment has been processed.");
});

updateTotal();
