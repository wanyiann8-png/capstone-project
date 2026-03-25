const API_BASE_URL = "http://localhost:3000";
const productsRow = document.getElementById("productsRow");
const loadProductsBtn = document.getElementById("loadProductsBtn");
const loader = document.getElementById("loader");
const messageBox = document.getElementById("messageBox");

/**
 * Show a bootstrap alert message
 * @param {string} message
 * @param {"success" | "danger" | "warning" | "info"} type
 */
function showMessage(message, type = "info") {
  messageBox.innerHTML = `
    <div class="alert alert-${type}" role="alert">
      ${message}
    </div>
  `;
}

/**
 * Clear the message box
 */
function clearMessage() {
  messageBox.innerHTML = "";
}

/**
 * Show or hide the loading spinner
 * @param {boolean} isLoading
 */
function toggleLoader(isLoading) {
  if (isLoading) {
    loader.classList.remove("d-none");
  } else {
    loader.classList.add("d-none");
  }
}

/**
 * Render products on the page
 * @param {Array} products
 */
function renderProducts(products) {
  if (!products.length) {
    productsRow.innerHTML = `
      <div class="col-12">
        <div class="alert alert-warning mb-0">
          No products found.
        </div>
      </div>
    `;
    return;
  }

  productsRow.innerHTML = products
    .map(
      (product) => `
        <div class="col-sm-6 col-lg-4 col-xl-3">
          <div class="card h-100 shadow-sm">
            <img
              src="${product.image}"
              class="card-img-top"
              alt="${product.name}"
            />
            <div class="card-body d-flex flex-column">
              <h5 class="card-title">${product.name}</h5>
              <p class="card-text text-muted small mb-2">
                ${product.description}
              </p>

              <ul class="list-group list-group-flush mb-3">
                <li class="list-group-item px-0">
                  <strong>Price:</strong> KES ${product.price.toLocaleString()}
                </li>
                <li class="list-group-item px-0">
                  <strong>Brand:</strong> ${product.brand}
                </li>
                <li class="list-group-item px-0">
                  <strong>Stock:</strong> ${product.stockQuantity}
                </li>
                <li class="list-group-item px-0">
                  <strong>Status:</strong>
                  <span class="badge ${
                    product.inStock ? "bg-success" : "bg-danger"
                  }">
                    ${product.inStock ? "In Stock" : "Out of Stock"}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      `
    )
    .join("");
}

/**
 * Fetch products from the API
 */
async function getProducts() {
  clearMessage();
  toggleLoader(true);
  productsRow.innerHTML = "";

  try {
    const response = await fetch(`${API_BASE_URL}/products`);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const products = await response.json();
    renderProducts(products);
    showMessage("Products loaded successfully.", "success");
  } catch (error) {
    console.error("Error fetching products:", error);
    showMessage("Failed to load products. Make sure JSON Server is running.", "danger");
  } finally {
    toggleLoader(false);
  }
}

// Load products when button is clicked
loadProductsBtn.addEventListener("click", getProducts);

// Optional: auto-load on page load
window.addEventListener("DOMContentLoaded", getProducts);