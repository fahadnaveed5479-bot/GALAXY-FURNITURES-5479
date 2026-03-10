// booking.js - Handles customer order submission

document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('booking-form');
    if (!bookingForm) return;

    bookingForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Gather data
        const name = document.getElementById('b-name').value;
        const phone = document.getElementById('b-phone').value;
        const address = document.getElementById('b-address').value;
        const item = document.getElementById('b-item').value;
        const total = parseFloat(document.getElementById('b-total').value);
        const advance = parseFloat(document.getElementById('b-advance').value);
        const notes = document.getElementById('b-notes').value;

        // Validate amounts
        if (advance > total) {
            alert("Advance payment cannot be greater than the total amount!");
            return;
        }

        // Generate a random Serial Number
        const randomNum = Math.floor(1000 + Math.random() * 9000);
        const dateStr = new Date().toISOString().slice(2, 10).replace(/-/g, ''); // YYMMDD
        const serialNo = `GF-${dateStr}-${randomNum}`;

        // Calculate remaining
        const remaining = total - advance;

        // Create Order Object
        const newOrder = {
            serialNo: serialNo,
            date: new Date().toLocaleDateString(),
            customerInfo: { name, phone, address },
            itemDetails: { item, notes },
            financials: { total, advance, remaining, status: advance >= total ? 'Fully Paid' : 'Pending' }
        };

        // Save to LocalStorage (Simulating Database)
        let orders = JSON.parse(localStorage.getItem('galaxy_orders')) || [];
        orders.push(newOrder);
        localStorage.setItem('galaxy_orders', JSON.stringify(orders));

        // Show Success UI
        document.getElementById('booking-container').style.display = 'none';
        document.getElementById('booking-success').style.display = 'block';
        document.getElementById('success-serial').innerText = serialNo;

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
