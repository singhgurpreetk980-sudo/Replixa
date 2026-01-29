function login() {
  alert("Firebase Login (Email/Password)");
  document.getElementById("loginBox").style.display = "none";
  document.getElementById("dashboard").style.display = "block";
}

function signup() {
  alert("Firebase Signup");
}

function logout() {
  location.reload();
}

function connectWhatsApp() {
  alert("Meta WhatsApp Embedded Signup for Replixa");
  document.getElementById("wa").innerText = "Connected";
}

function upgrade() {
  var options = {
    key: "RAZORPAY_KEY",
    amount: 19900,
    currency: "INR",
    name: "Replixa",
    description: "WhatsApp AI Auto Reply – Monthly Plan",
    handler: function () {
      alert("Payment Successful – Plan Activated");
      document.getElementById("plan").innerText = "PAID";
    }
  };
  new Razorpay(options).open();
}

