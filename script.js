const cartCountElement = document.getElementById('cart-count');
const statusMessageElement = document.getElementById('status-message');

let cartCount = 0;
let timeoutId;

document.querySelectorAll('.add-btn').forEach((button) => {
  button.addEventListener('click', () => {
    cartCount += 1;
    cartCountElement.textContent = cartCount;

    const itemName = button.getAttribute('data-item');
    statusMessageElement.textContent = `${itemName} added to your cart`;
    statusMessageElement.classList.add('show');

    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      statusMessageElement.classList.remove('show');
    }, 1800);
  });
});
