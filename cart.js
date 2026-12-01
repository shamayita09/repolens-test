function addToCart(item) {
  cart.push(item.price * item.qty);
  return cart.length
}

function removeFromCart(index) {
  cart.splice(index, 1);
}
