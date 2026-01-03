// Checkout page with Razorpay integration
import cart from './cart.js';

// Razorpay configuration (placeholder keys)
const RAZORPAY_KEY = 'rzp_test_placeholder_key';

function renderOrderSummary() {
    const items = cart.getItems();
    const orderItemsContainer = document.getElementById('order-items');

    if (items.length === 0) {
        window.location.href = '/cart.html';
        return;
    }

    orderItemsContainer.innerHTML = items.map(item => `
    <div class="order-item">
      <span class="order-item-name">${item.title}</span>
      <span class="order-item-price">₹${item.price}</span>
    </div>
  `).join('');

    updateTotals();
}

function updateTotals() {
    const subtotal = cart.getTotal();
    const tax = Math.round(subtotal * 0.18); // 18% GST
    const total = subtotal + tax;

    document.getElementById('subtotal').textContent = `₹${subtotal}`;
    document.getElementById('tax').textContent = `₹${tax}`;
    document.getElementById('total').textContent = `₹${total}`;
}

function initializeRazorpay() {
    const payBtn = document.getElementById('pay-btn');
    const form = document.getElementById('checkout-form');

    payBtn.addEventListener('click', (e) => {
        e.preventDefault();

        // Validate form
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const email = document.getElementById('email').value;
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;

        const subtotal = cart.getTotal();
        const tax = Math.round(subtotal * 0.18);
        const total = subtotal + tax;

        // Razorpay options
        const options = {
            key: RAZORPAY_KEY,
            amount: total * 100, // Amount in paise
            currency: 'INR',
            name: 'TrendBuzzers',
            description: 'PDF Purchase',
            image: '/assets/logo-placeholder.svg',
            prefill: {
                name: name,
                email: email,
                contact: phone
            },
            theme: {
                color: '#14B8A6'
            },
            handler: function (response) {
                // Payment successful
                handlePaymentSuccess(response, email);
            },
            modal: {
                ondismiss: function () {
                    console.log('Payment cancelled');
                }
            }
        };

        // Open Razorpay checkout
        const rzp = new Razorpay(options);
        rzp.open();
    });
}

function handlePaymentSuccess(response, email) {
    // Store purchase in localStorage (in production, this would be on backend)
    const purchases = JSON.parse(localStorage.getItem('purchases') || '[]');
    const items = cart.getItems();

    const purchase = {
        id: Date.now(),
        orderId: response.razorpay_payment_id,
        items: items,
        email: email,
        date: new Date().toISOString(),
        total: cart.getTotal()
    };

    purchases.push(purchase);
    localStorage.setItem('purchases', JSON.stringify(purchases));

    // Clear cart
    cart.clear();

    // Redirect to success page or dashboard
    alert('Payment successful! Redirecting to your dashboard...');
    window.location.href = '/dashboard.html';
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderOrderSummary();
    initializeRazorpay();
});
