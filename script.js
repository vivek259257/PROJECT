function goToProduct() {
  window.location.href = "product.html";
}

function buy(product) {
  document.getElementById("msg").innerHTML =
    "✅ You ordered: " + product;

  alert("Order placed for " + product + " 🎉");
}