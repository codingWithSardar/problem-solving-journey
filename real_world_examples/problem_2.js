const cart = [
  { name: "Laptop", price: 100000, quantity: 1 },
  { name: "Mouse", price: 2000, quantity: 2 },
  { name: "Keyboard", price: 5000, quantity: 1 },
  { name: "Headphones", price: 3000, quantity: 2 },
];

function calculateCartTotal(cart) {
  const totalAmount = cart.reduce(
    (total, product) => total + product.price * product.quantity,
    0,
  );

  return totalAmount;
}

console.log(calculateCartTotal(cart));
