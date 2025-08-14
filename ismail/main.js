document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");

  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // تحقق من الحقول
    if (email === "" || password === "") {
      Swal.fire({
        icon: "warning",
        title: "الحقول فارغة",
        text: "من فضلك ادخل البريد الإلكتروني وكلمة المرور"
      });
      return;
    }

    // بيانات الدخول الثابتة (Hardcoded)
    const correctEmail = "admin@example.com";
    const correctPassword = "123456";

   if (email === correctEmail && password === correctPassword) {
  // تسجيل الدخول
  localStorage.setItem("isLoggedIn", "true");
  window.location.href = "home.html";
} else {
  Swal.fire({
    icon: "error",
    title: "Data error",
    text: "Email or password is incorrect"
  }).then(() => {
    // بعد إغلاق SweetAlert → امسح البيانات
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
    document.getElementById("email").focus();
  });
}

  });
});
function logout() {
  localStorage.removeItem("isLoggedIn");
  window.location.href = "index.html";
}
// التحقق من تسجيل الدخول
// منع الوصول للصفحة بدون تسجيل دخو







// التحقق من تسجيل الدخول - استثناء صفحة index.html










// تعريف المنتجات مرة واحدة فقط
var products = [
  { id: 1, name: "Laptop", price: 1500, img: "kk.jpg" },
  { id: 2, name: "Phone", price: 800, img: "uu.jpg" },
  { id: 3, name: "Headphones", price: 250, img: "ll.jpg" },
];

// عرض المنتجات
function renderProducts() {
  const container = document.getElementById("product-list");
  container.innerHTML = "";

  products.forEach(product => {
    const col = document.createElement("div");
    col.className = "col-md-4 mb-4";

    col.innerHTML = `
      <div class="card h-100 shadow-sm">
        <img src="${product.img}" class="card-img-top img-fluid w-100 rounded">
        <div class="card-body d-flex flex-column justify-content-between">
          <h5 class="card-title">${product.name}</h5>
          <p class="card-text">السعر: $${product.price}</p>
          <div class="mt-auto d-flex justify-content-between">
            <button class="btn btn-success btn-sm" onclick="addToCart(${product.id})">Add to Cart</button>
            <button class="btn btn-danger btn-sm" onclick="removeProduct(${product.id})">Remove</button>
          </div>
        </div>
      </div>
    `;
    container.appendChild(col);
  });
}

// حذف منتج
function removeProduct(id) {
  Swal.fire({
    title: 'هل أنت متأكد؟',
    text: "لن تتمكن من التراجع بعد الحذف!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'نعم، احذفه!',
    cancelButtonText: 'إلغاء'
  }).then((result) => {
    if (result.isConfirmed) {
      products = products.filter(p => p.id !== id);
      renderProducts();
      Swal.fire('تم الحذف!', 'تم حذف المنتج بنجاح.', 'success');
    }
  });
}

// إضافة إلى السلة
function addToCart(id) {
  const product = products.find(p => p.id === id);
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const exists = cart.find(item => item.id === id);

  if (exists) {
    Swal.fire({
      icon: 'info',
      title: 'المنتج موجود بالفعل في السلة',
      timer: 1500,
      showConfirmButton: false
    });
  } else {
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();

    Swal.fire({
      icon: 'success',
      title: 'تمت الإضافة',
      text: `${product.name} تمت إضافته إلى السلة`,
      timer: 1500,
      showConfirmButton: false
    });
  }
}


// تسجيل الخروج
function logout() {
  localStorage.removeItem("isLoggedIn");
  window.location.href = "index.html";
}

// تحميل المنتجات عند فتح الصفحة
document.addEventListener("DOMContentLoaded", renderProducts);
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  document.getElementById("cart-count").textContent = cart.length;
}
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  updateCartCount();
});
function showCart() {
  cartItems.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="text-center">السلة فارغة</p>`;
  } else {
    cart.forEach((item, idx) => {
      total += item.price * item.quantity;

      const card = document.createElement("div");
      card.classList.add("card", "mb-3", "p-2", "shadow-sm");
      card.style.animation = "fadeInUp 0.3s ease forwards";
      card.style.display = "flex";
      card.style.alignItems = "center";

      card.innerHTML = `
        <img src="${item.image}" alt="${item.name}" style="width: 80px; height: 80px; object-fit: cover; border-radius: 5px; border: 1px solid #ddd; margin-right: 15px;">
        <div style="flex-grow:1;">
          <h6 class="mb-1">${item.name}</h6>
          <p class="mb-0">الكمية: ${item.quantity}</p>
          <p class="mb-0">السعر للوحدة: $${item.price.toFixed(2)}</p>
        </div>
        <button class="btn btn-danger btn-sm" onclick="removeFromCart(${idx})">حذف</button>
      `;

      cartItems.appendChild(card);
    });
  }

  cartTotal.textContent = total.toFixed(2);

  document.getElementById("cart-modal").style.display = "block";
  document.getElementById("cart-overlay").style.display = "block";
}


