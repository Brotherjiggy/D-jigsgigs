
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("productSearch");
  const searchButton = document.getElementById("searchButton");
  const sortSelect = document.getElementById("sortProducts");
  const productGrid = document.getElementById("productGrid");
  const resultCount = document.getElementById("resultCount");
  const emptyResults = document.getElementById("emptyResults");
  const filterButtons = document.querySelectorAll(".filter-button");
  const sellerCheckboxes = document.querySelectorAll(".seller-checkbox");
  const clearFilters = document.getElementById("clearFilters");
  const resetSearch = document.getElementById("resetSearch");

  if (!productGrid) return;

  const products = Array.from(
    productGrid.querySelectorAll(".product-card")
  );

  let activeCategory = "all";

  function updateProducts() {
    const searchTerm = searchInput.value.trim().toLowerCase();

    const selectedSellers = Array.from(sellerCheckboxes)
      .filter(checkbox => checkbox.checked)
      .map(checkbox => checkbox.value);

    const sortValue = sortSelect.value;

    let visibleProducts = products.filter(product => {
      const categoryMatch =
        activeCategory === "all" ||
        product.dataset.category === activeCategory;

      const searchMatch =
        product.dataset.name.toLowerCase().includes(searchTerm) ||
        product.textContent.toLowerCase().includes(searchTerm);

      const sellerMatch =
        selectedSellers.length === 0 ||
        selectedSellers.includes(product.dataset.seller);

      return categoryMatch && searchMatch && sellerMatch;
    });

    if (sortValue === "low") {
      visibleProducts.sort(
        (a, b) => Number(a.dataset.price) - Number(b.dataset.price)
      );
    }

    if (sortValue === "high") {
      visibleProducts.sort(
        (a, b) => Number(b.dataset.price) - Number(a.dataset.price)
      );
    }

    if (sortValue === "name") {
      visibleProducts.sort((a, b) =>
        a.dataset.name.localeCompare(b.dataset.name)
      );
    }

    products.forEach(product => {
      product.hidden = !visibleProducts.includes(product);
    });

    // Reorder visible products in the catalogue
    visibleProducts.forEach(product => {
      productGrid.appendChild(product);
    });

    resultCount.textContent = visibleProducts.length;

    emptyResults.hidden = visibleProducts.length !== 0;
    productGrid.hidden = visibleProducts.length === 0;
  }

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;

      filterButtons.forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");
      updateProducts();
    });
  });

  searchButton.addEventListener("click", updateProducts);

  searchInput.addEventListener("input", updateProducts);

  searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
      updateProducts();
    }
  });

  sortSelect.addEventListener("change", updateProducts);

  sellerCheckboxes.forEach(checkbox => {
    checkbox.addEventListener("change", updateProducts);
  });

  function resetAllFilters() {
    activeCategory = "all";
    searchInput.value = "";
    sortSelect.value = "featured";

    sellerCheckboxes.forEach(checkbox => {
      checkbox.checked = false;
    });

    filterButtons.forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.category === "all"
      );
    });

    updateProducts();
  }

  clearFilters.addEventListener("click", resetAllFilters);
  resetSearch.addEventListener("click", resetAllFilters);

  updateProducts();
});
