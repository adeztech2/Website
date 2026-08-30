// REGISTER
const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;

    if (!name || !email || !phone || !password) {
      alert("Please complete all fields.");
      return;
    }

    const user = {
      name,
      email,
      phone,
      password
    };

    localStorage.setItem("adezUser", JSON.stringify(user));

    alert("Account created successfully!");

    window.location.href = "dashboard.html";
  });
}


// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const savedUser = JSON.parse(
      localStorage.getItem("adezUser")
    );

    if (!savedUser) {
      alert("No account found. Please register first.");
      return;
    }

    if (
      email === savedUser.email &&
      password === savedUser.password
    ) {
      window.location.href = "dashboard.html";
    } else {
      alert("Incorrect email or password.");
    }
  });
}


// DASHBOARD USER
const userName = document.getElementById("userName");

if (userName) {
  const savedUser = JSON.parse(
    localStorage.getItem("adezUser")
  );

  if (savedUser) {
    userName.textContent = savedUser.name;
  } else {
    userName.textContent = "User";
  }
}


// ORDER
const orderForm = document.getElementById("orderForm");

if (orderForm) {
  orderForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const service = document.getElementById("service").value;
    const link = document.getElementById("serviceLink").value;
    const quantity = document.getElementById("quantity").value;

    if (!service || !link || !quantity) {
      alert("Please complete the order.");
      return;
    }

    const order = {
      service,
      link,
      quantity
    };

    localStorage.setItem(
      "adezOrder",
      JSON.stringify(order)
    );

    window.location.href = "payment.html";
  });
}


// PAYMENT PAGE
const paymentService =
  document.getElementById("paymentService");

if (paymentService) {

  const order = JSON.parse(
    localStorage.getItem("adezOrder")
  );

  if (order) {

    paymentService.textContent = order.service;

    document.getElementById(
      "paymentQuantity"
    ).textContent = order.quantity;

    document.getElementById(
      "paymentTotal"
    ).textContent = "KSh 0.00";
  }
}


// MPESA
function payMpesa() {

  alert(
    "M-PESA payment integration is not connected yet. " +
    "Connect a licensed payment provider before accepting real payments."
  );

}


// CARD
function payCard() {

  alert(
    "Card payment integration is not connected yet. " +
    "Connect a licensed payment provider before accepting real payments."
  );

}


// LOGOUT
function logout() {

  localStorage.removeItem("adezUser");
  localStorage.removeItem("adezOrder");

  window.location.href = "index.html";

}
