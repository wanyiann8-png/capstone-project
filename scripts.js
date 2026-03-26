const API_BASE_URL = "http://localhost:3000";


const productsRow = document.getElementById("productsRow");
const productsTableBody = document.getElementById("productsTableBody");
const loadProductsBtn = document.getElementById("loadProductsBtn");
const loader = document.getElementById("loader");
const messageBox = document.getElementById("messageBox");

const customerViewBtn = document.getElementById("customerViewBtn");
const adminViewBtn = document.getElementById("adminViewBtn");
const customerViewSection = document.getElementById("customerViewSection");
const adminViewSection = document.getElementById("adminViewSection");
const openAddModalBtn = document.getElementById("openAddModalBtn");

const productForm = document.getElementById("productForm");
const productModalLabel = document.getElementById("productModalLabel");
const productModalElement = document.getElementById("productModal");
const productModal = new bootstrap.Modal(productModalElement);

const productIdInput = document.getElementById("productId");
const productNameInput = document.getElementById("productName");
const productBrandInput = document.getElementById("productBrand");
const productPriceInput = document.getElementById("productPrice");
const productStockQuantityInput = document.getElementById("productStockQuantity");
const productCategoryIdInput = document.getElementById("productCategoryId");
const productImageInput = document.getElementById("productImage");
const productSkuInput = document.getElementById("productSku");
const productInStockInput = document.getElementById("productInStock");
const productDescriptionInput = document.getElementById("productDescription");

const cartCountBadge = document.getElementById("cartCountBadge");
const cartItemsContainer = document.getElementById("cartItemsContainer");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");
const clearCartBtn = document.getElementById("clearCartBtn");

let currentView = "customer";
let productsCache = [];
let cart = [];

/**
 * Show a bootstrap alert message
 * @param {string} message
 * @param {"success" | "danger" | "warning" | "info"} type
 */
function showMessage(message, type = "info") {
  messageBox.innerHTML = `
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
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
  loader.classList.toggle("d-none", !isLoading);
}

/**
 * Format a price in Kenyan shillings
 * @param {number} amount
 * @returns {string}
 */
function formatPrice(amount) {
  return Number(amount).toLocaleString();
}

/**
 * Set current view
 * @param {"customer" | "admin"} view
 */
function setView(view) {
  currentView = view;

  const isCustomerView = view === "customer";

  customerViewSection.classList.toggle("d-none", !isCustomerView);
  adminViewSection.classList.toggle("d-none", isCustomerView);
  openAddModalBtn.classList.toggle("d-none", isCustomerView);

  customerViewBtn.classList.toggle("active", isCustomerView);
  customerViewBtn.classList.toggle("btn-primary", isCustomerView);
  customerViewBtn.classList.toggle("btn-outline-primary", !isCustomerView);

  adminViewBtn.classList.toggle("active", !isCustomerView);
  adminViewBtn.classList.toggle("btn-primary", !isCustomerView);
  adminViewBtn.classList.toggle("btn-outline-primary", isCustomerView);
}

/**
 * Render products as cards for the customer view
 * @param {Array} products
 */
function renderProducts(products) {
  if (!products.length) {
    productsRow.innerHTML = `
      <div class="col-12">
        <div class="alert alert-warning mb-0">No products found.</div>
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
                  <strong>Price:</strong> KES ${formatPrice(product.price)}
                </li>
                <li class="list-group-item px-0">
                  <strong>Brand:</strong> ${product.brand}
                </li>
                <li class="list-group-item px-0">
                  <strong>Stock:</strong> ${product.stockQuantity}
                </li>
                <li class="list-group-item px-0">
                  <strong>Status:</strong>
                  <span class="badge ${product.inStock ? "bg-success" : "bg-danger"}">
                    ${product.inStock ? "In Stock" : "Out of Stock"}
                  </span>
                </li>
              </ul>

              <div class="mt-auto">
                <button
                  class="btn btn-primary w-100 add-to-cart-btn"
                  data-id="${product.id}"
                  type="button"
                  ${!product.inStock || product.stockQuantity <= 0 ? "disabled" : ""}
                >
                  ${!product.inStock || product.stockQuantity <= 0 ? "Out of Stock" : "Add to Cart"}
                </button>
              </div>
            </div>
          </div>
        </div>
      `
    )
    .join("");
}

/**
 * Render products in a table for the admin view
 * @param {Array} products
 */
function renderProductsTable(products) {
  if (!products.length) {
    productsTableBody.innerHTML = `
      <tr>
        <td colspan="8" class="text-center text-muted py-4">No products found.</td>
      </tr>
    `;
    return;
  }

  productsTableBody.innerHTML = products
    .map(
      (product, index) => `
        <tr>
          <td>${index + 1}</td>
          <td>
            <img
              src="${product.image}"
              alt="${product.name}"
              width="50"
              height="50"
              class="rounded object-fit-cover"
              style="object-fit: cover;"
            />
          </td>
          <td>${product.name}</td>
          <td>${product.brand}</td>
          <td>${formatPrice(product.price)}</td>
          <td>${product.stockQuantity}</td>
          <td>
            <span class="badge ${product.inStock ? "bg-success" : "bg-danger"}">
              ${product.inStock ? "In Stock" : "Out of Stock"}
            </span>
          </td>
          <td>
            <div class="d-flex gap-2">
              <button
                class="btn btn-sm btn-warning edit-btn"
                data-id="${product.id}"
                type="button"
              >
                Edit
              </button>
              <button
                class="btn btn-sm btn-danger delete-btn"
                data-id="${product.id}"
                type="button"
              >
                Delete
              </button>
            </div>
          </td>
        </tr>
      `
    )
    .join("");
}

/**
 * Render the cart UI
 */
function renderCart() {
  if (!cart.length) {
    cartItemsContainer.innerHTML = `
      <div class="alert alert-info mb-0">
        Your cart is empty.
      </div>
    `;
    cartTotal.textContent = "0";
    cartCountBadge.textContent = "0";
    checkoutBtn.disabled = true;
    clearCartBtn.disabled = true;
    return;
  }

  cartItemsContainer.innerHTML = `
    <div class="table-responsive">
      <table class="table align-middle">
        <thead class="table-light">
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th style="width: 160px;">Quantity</th>
            <th>Subtotal</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          ${cart
            .map(
              (item) => `
                <tr>
                  <td>
                    <div class="fw-semibold">${item.name}</div>
                    <div class="small text-muted">Available stock: ${item.stockQuantity}</div>
                  </td>
                  <td>KES ${formatPrice(item.price)}</td>
                  <td>
                    <div class="d-flex align-items-center gap-2">
                      <button
                        class="btn btn-sm btn-outline-secondary decrease-cart-btn"
                        data-id="${item.id}"
                        type="button"
                      >
                        -
                      </button>
                      <span>${item.quantity}</span>
                      <button
                        class="btn btn-sm btn-outline-secondary increase-cart-btn"
                        data-id="${item.id}"
                        type="button"
                        ${item.quantity >= item.stockQuantity ? "disabled" : ""}
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td>KES ${formatPrice(item.price * item.quantity)}</td>
                  <td>
                    <button
                      class="btn btn-sm btn-outline-danger remove-cart-item-btn"
                      data-id="${item.id}"
                      type="button"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              `
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  cartTotal.textContent = formatPrice(total);
  cartCountBadge.textContent = totalItems;
  checkoutBtn.disabled = false;
  clearCartBtn.disabled = false;
}

/**
 * Get all products
 */
async function getProducts() {
  clearMessage();
  toggleLoader(true);

  try {
    const response = await fetch(`${API_BASE_URL}/products`);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const products = await response.json();
    productsCache = products;

    syncCartWithProducts();
    renderProducts(products);
    renderProductsTable(products);
    renderCart();
  } catch (error) {
    console.error("Error fetching products:", error);
    showMessage("Failed to load products. Make sure JSON Server is running.", "danger");
  } finally {
    toggleLoader(false);
  }
}

/**
 * Reset product form to default state
 */
function resetProductForm() {
  productForm.reset();
  productIdInput.value = "";
  productInStockInput.checked = true;
  productModalLabel.textContent = "Add Product";
}

/**
 * Fill form with product data for editing
 * @param {Object} product
 */
function populateProductForm(product) {
  productIdInput.value = product.id;
  productNameInput.value = product.name;
  productBrandInput.value = product.brand;
  productPriceInput.value = product.price;
  productStockQuantityInput.value = product.stockQuantity;
  productCategoryIdInput.value = product.categoryId;
  productImageInput.value = product.image;
  productSkuInput.value = product.sku;
  productInStockInput.checked = product.inStock;
  productDescriptionInput.value = product.description;
  productModalLabel.textContent = "Edit Product";
}

/**
 * Build product payload from form
 * @returns {Object}
 */
function getProductPayloadFromForm() {
  const stockQuantity = Number(productStockQuantityInput.value);

  return {
    name: productNameInput.value.trim(),
    brand: productBrandInput.value.trim(),
    price: Number(productPriceInput.value),
    stockQuantity,
    categoryId: Number(productCategoryIdInput.value),
    image: productImageInput.value.trim(),
    sku: productSkuInput.value.trim(),
    inStock: productInStockInput.checked && stockQuantity > 0,
    description: productDescriptionInput.value.trim()
  };
}

/**
 * Add a new product
 * @param {Object} productData
 */
async function addProduct(productData) {
  try {
    const response = await fetch(`${API_BASE_URL}/products`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(productData)
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    await response.json();
    productModal.hide();
    resetProductForm();
    showMessage("Product added successfully.", "success");
    await getProducts();
  } catch (error) {
    console.error("Error adding product:", error);
    showMessage("Failed to add product.", "danger");
  }
}

/**
 * Update a product
 * @param {number} productId
 * @param {Object} productData
 */
async function updateProduct(productId, productData) {
  try {
    const response = await fetch(`${API_BASE_URL}/products/${productId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        id: Number(productId),
        ...productData
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    await response.json();
    productModal.hide();
    resetProductForm();
    showMessage("Product updated successfully.", "success");
    await getProducts();
  } catch (error) {
    console.error("Error updating product:", error);
    showMessage("Failed to update product.", "danger");
  }
}

/**
 * Delete a product
 * @param {number|string} productId
 */
async function deleteProduct(productId) {
  const confirmed = window.confirm("Are you sure you want to delete this product?");

  if (!confirmed) return;

  try {
    const response = await fetch(`${API_BASE_URL}/products/${productId}`, {
      method: "DELETE"
    });

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    cart = cart.filter((item) => String(item.id) !== String(productId));
    renderCart();

    showMessage("Product deleted successfully.", "success");
    await getProducts();
  } catch (error) {
    console.error("Error deleting product:", error);
    showMessage("Failed to delete product.", "danger");
  }
}

/**
 * Add product to cart
 * @param {string|number} productId
 */
function addToCart(productId) {
  const product = productsCache.find(
    (item) => String(item.id) === String(productId)
  );

  if (!product) {
    showMessage("Product not found.", "warning");
    return;
  }

  if (!product.inStock || product.stockQuantity <= 0) {
    showMessage("This product is out of stock.", "warning");
    return;
  }

  const existingCartItem = cart.find(
    (item) => String(item.id) === String(productId)
  );

  if (existingCartItem) {
    if (existingCartItem.quantity >= product.stockQuantity) {
      showMessage("Cannot add more than available stock.", "warning");
      return;
    }

    existingCartItem.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      stockQuantity: product.stockQuantity
    });
  }

  renderCart();
  showMessage(`${product.name} added to cart.`, "success");
}

/**
 * Remove one cart item completely
 * @param {string|number} productId
 */
function removeCartItem(productId) {
  cart = cart.filter((item) => String(item.id) !== String(productId));
  renderCart();
}

/**
 * Increase quantity in cart
 * @param {string|number} productId
 */
function increaseCartItemQuantity(productId) {
  const cartItem = cart.find((item) => String(item.id) === String(productId));
  if (!cartItem) return;

  if (cartItem.quantity >= cartItem.stockQuantity) {
    showMessage("Cannot add more than available stock.", "warning");
    return;
  }

  cartItem.quantity += 1;
  renderCart();
}

/**
 * Decrease quantity in cart
 * @param {string|number} productId
 */
function decreaseCartItemQuantity(productId) {
  const cartItem = cart.find((item) => String(item.id) === String(productId));
  if (!cartItem) return;

  if (cartItem.quantity <= 1) {
    removeCartItem(productId);
    return;
  }

  cartItem.quantity -= 1;
  renderCart();
}

/**
 * Clear all cart items
 */
function clearCart() {
  cart = [];
  renderCart();
}

/**
 * Sync cart with latest stock after refresh
 */
function syncCartWithProducts() {
  cart = cart
    .map((cartItem) => {
      const product = productsCache.find(
        (item) => String(item.id) === String(cartItem.id)
      );

      if (!product || product.stockQuantity <= 0 || !product.inStock) {
        return null;
      }

      return {
        ...cartItem,
        price: product.price,
        stockQuantity: product.stockQuantity,
        quantity: Math.min(cartItem.quantity, product.stockQuantity)
      };
    })
    .filter(Boolean);
}

/**
 * Checkout cart:
 * For each cart item, PATCH stockQuantity and inStock
 */
async function checkout() {
  if (!cart.length) {
    showMessage("Your cart is empty.", "warning");
    return;
  }

  try {
    checkoutBtn.disabled = true;
    clearMessage();

    for (const cartItem of cart) {
      const product = productsCache.find(
        (item) => String(item.id) === String(cartItem.id)
      );

      if (!product) {
        throw new Error(`Product with ID ${cartItem.id} no longer exists.`);
      }

      if (cartItem.quantity > product.stockQuantity) {
        throw new Error(
          `${product.name} does not have enough stock. Available: ${product.stockQuantity}`
        );
      }

      const newStockQuantity = product.stockQuantity - cartItem.quantity;

      const response = await fetch(`${API_BASE_URL}/products/${product.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          stockQuantity: newStockQuantity,
          inStock: newStockQuantity > 0
        })
      });

      if (!response.ok) {
        throw new Error(`Failed to update stock for ${product.name}`);
      }
    }

    clearCart();
    showMessage("Checkout successful. Stock updated.", "success");
    await getProducts();
  } catch (error) {
    console.error("Checkout error:", error);
    showMessage(error.message || "Checkout failed.", "danger");
  } finally {
    checkoutBtn.disabled = false;
  }
}

/**
 * Handle submit for add/edit
 * @param {SubmitEvent} event
 */
async function handleProductFormSubmit(event) {
  event.preventDefault();

  const productData = getProductPayloadFromForm();
  const productId = productIdInput.value;

  if (productId) {
    await updateProduct(Number(productId), productData);
  } else {
    await addProduct(productData);
  }
}

/**
 * Handle clicks on edit/delete buttons in admin table
 * @param {MouseEvent} event
 */
function handleTableActions(event) {
  const editBtn = event.target.closest(".edit-btn");
  const deleteBtn = event.target.closest(".delete-btn");

  if (editBtn) {
    const productId = editBtn.dataset.id;
    const product = productsCache.find(
      (item) => String(item.id) === String(productId)
    );

    if (!product) {
      showMessage("Product not found.", "warning");
      return;
    }

    populateProductForm(product);
    productModal.show();
    return;
  }

  if (deleteBtn) {
    const productId = deleteBtn.dataset.id;
    deleteProduct(productId);
  }
}

/**
 * Handle clicks on customer product cards
 * @param {MouseEvent} event
 */
function handleCustomerActions(event) {
  const addToCartBtn = event.target.closest(".add-to-cart-btn");

  if (addToCartBtn) {
    const productId = addToCartBtn.dataset.id;
    addToCart(productId);
  }
}

/**
 * Handle actions inside cart modal
 * @param {MouseEvent} event
 */
function handleCartActions(event) {
  const increaseBtn = event.target.closest(".increase-cart-btn");
  const decreaseBtn = event.target.closest(".decrease-cart-btn");
  const removeBtn = event.target.closest(".remove-cart-item-btn");

  if (increaseBtn) {
    increaseCartItemQuantity(increaseBtn.dataset.id);
    return;
  }

  if (decreaseBtn) {
    decreaseCartItemQuantity(decreaseBtn.dataset.id);
    return;
  }

  if (removeBtn) {
    removeCartItem(removeBtn.dataset.id);
  }
}

/**
 * Open modal in add mode
 */
function handleOpenAddModal() {
  resetProductForm();
}

/**
 * Event listeners
 */
loadProductsBtn.addEventListener("click", getProducts);

customerViewBtn.addEventListener("click", () => setView("customer"));
adminViewBtn.addEventListener("click", () => setView("admin"));

openAddModalBtn.addEventListener("click", handleOpenAddModal);
productForm.addEventListener("submit", handleProductFormSubmit);
productsTableBody.addEventListener("click", handleTableActions);
productsRow.addEventListener("click", handleCustomerActions);

cartItemsContainer.addEventListener("click", handleCartActions);
clearCartBtn.addEventListener("click", clearCart);
checkoutBtn.addEventListener("click", checkout);

window.addEventListener("DOMContentLoaded", async () => {
  setView("customer");
  renderCart();
  await getProducts();
});