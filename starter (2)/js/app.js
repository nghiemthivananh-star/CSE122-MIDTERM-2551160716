// Bài thi CSE122: viết JavaScript tại đây.
const products = [
  {
    id: 1,
    name: "Gói gym cơ bản",
    price: 699000,
  },
  {
    id: 2,
    name: "Gói Yoga thư giãn",
    price: 799000,
  },
  {
    id: 3,
    name: "Gói PT cá nhân",
    price: 1190000,
  },
];

const cart = [];
const cartItems = document.querySelector("#cart-items");
const totalPrice = document.querySelector("#total-price");
const cartCount = document.querySelector("#cart-count");
const clearCart = document.querySelector("#clear-cart");

function renderCart() {
  cartItems.innerHTML = "";

  let total = 0;
  let count = 0;

  cart.forEach(function (item, index) {
    let money = item.price * item.quantity;

    total = total + money;
    count = count + item.quantity;

    cartItems.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>${item.price.toLocaleString("vi-VN")} đ</td>

        <td>
          <button class="decrease" data-index="${index}">-</button>
          ${item.quantity}
          <button class="increase" data-index="${index}">+</button>
        </td>

        <td>${money.toLocaleString("vi-VN")} đ</td>

        <td>
          <button class="delete" data-index="${index}">Xóa</button>
        </td>
      </tr>
    `;
  });

  totalPrice.innerText = total.toLocaleString("vi-VN") + " đ";

  cartCount.innerText = count;
}
const addButtons = document.querySelectorAll(".add-to-cart");

addButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    let id = Number(button.dataset.id);

    let product = products.find(function (item) {
      return item.id === id;
    });

    let cartItem = cart.find(function (item) {
      return item.id === id;
    });

    if (cartItem) {
      cartItem.quantity = cartItem.quantity + 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
      });
    }

    renderCart();
  });
});

cartItems.addEventListener("click", function (event) {
  let index = Number(event.target.dataset.index);

  if (event.target.classList.contains("increase")) {
    cart[index].quantity = cart[index].quantity + 1;
  }

  if (event.target.classList.contains("decrease")) {
    if (cart[index].quantity > 1) {
      cart[index].quantity = cart[index].quantity - 1;
    }
  }

  if (event.target.classList.contains("delete")) {
    cart.splice(index, 1);
  }

  renderCart();
});

clearCart.addEventListener("click", function () {
  cart.splice(0, cart.length);

  renderCart();
});
const form = document.querySelector("#checkout-form");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let name = document.querySelector("#name").value.trim();
  let email = document.querySelector("#email").value.trim();
  let phone = document.querySelector("#phone").value.trim();

  if (name === "") {
    alert("Vui lòng nhập họ tên!");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert("Email không hợp lệ!");
    return;
  }

  if (!/^[0-9]{10}$/.test(phone)) {
    alert("Số điện thoại phải có 10 chữ số!");
    return;
  }

  if (cart.length === 0) {
    alert("Vui lòng thêm gói tập vào giỏ hàng!");
    return;
  }

  alert("Đăng ký thành công!");

  form.reset();
});
