let cartCount = 0;
const cartDisplay = document.getElementById('cart-val');
const buttons = document.querySelectorAll('.add-btn');

buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        cartCount++;
        cartDisplay.innerText = cartCount;
        btn.innerText = "In Cart";
        btn.style.backgroundColor = "#ffa41c";
    });
});