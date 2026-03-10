// admin.js - Handles Admin Dashboard Logic

let currentEditSerial = null;

document.addEventListener('DOMContentLoaded', () => {
    renderDashboard();
});

function renderDashboard() {
    const orders = JSON.parse(localStorage.getItem('galaxy_orders')) || [];
    const tbody = document.getElementById('orders-tbody');
    tbody.innerHTML = '';

    let totalOrders = orders.length;
    let totalRevenue = 0;
    let totalAdvances = 0;
    let totalRemaining = 0;

    // Load mock data if empty for demonstration
    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" style="text-align:center; padding: 2rem; color:#888;">No orders found. Use the Booking page to create an order.</td></tr>';
    }

    orders.forEach(order => {
        // Calculations for stats
        totalRevenue += order.financials.total;
        totalAdvances += order.financials.advance;
        totalRemaining += order.financials.remaining;

        const statusClass = order.financials.status === 'Fully Paid' ? 'status-paid' : 'status-pending';

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td style="font-family: monospace; font-weight:600;">${order.serialNo}</td>
            <td>${order.date}</td>
            <td>
                <strong>${order.customerInfo.name}</strong><br>
                <small class="text-light-gray">${order.customerInfo.phone}</small>
            </td>
            <td>${order.itemDetails.item}</td>
            <td>${order.financials.total.toLocaleString()}</td>
            <td style="color:#28a745; font-weight:500;">${order.financials.advance.toLocaleString()}</td>
            <td style="color:#dc3545; font-weight:500;">${order.financials.remaining.toLocaleString()}</td>
            <td><span class="status-badge ${statusClass}">${order.financials.status}</span></td>
            <td>
                <button class="action-btn" title="Update Payment" onclick="openPaymentModal('${order.serialNo}')">
                    <i class="fa-solid fa-money-bill-transfer"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    // Update Stats UI
    document.getElementById('stat-total-orders').innerText = totalOrders;
    document.getElementById('stat-total-revenue').innerText = 'Rs ' + totalRevenue.toLocaleString();
    document.getElementById('stat-advances').innerText = 'Rs ' + totalAdvances.toLocaleString();
    document.getElementById('stat-remaining').innerText = 'Rs ' + totalRemaining.toLocaleString();
}

// Modal Logic
function openPaymentModal(serialNo) {
    currentEditSerial = serialNo;
    document.getElementById('modal-serial').innerText = serialNo;
    document.getElementById('update-amount').value = '';
    document.getElementById('paymentModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('paymentModal').style.display = 'none';
    currentEditSerial = null;
}

function processPayment() {
    const amountStr = document.getElementById('update-amount').value;
    if (!amountStr) return alert('Enter an amount');
    const amount = parseFloat(amountStr);

    let orders = JSON.parse(localStorage.getItem('galaxy_orders')) || [];

    const index = orders.findIndex(o => o.serialNo === currentEditSerial);
    if (index > -1) {
        const order = orders[index];
        if (amount > order.financials.remaining) {
            return alert('Payment exceeds remaining balance!');
        }

        // Update financial data
        order.financials.advance += amount;
        order.financials.remaining -= amount;

        if (order.financials.remaining === 0) {
            order.financials.status = 'Fully Paid';
        }

        // Save
        localStorage.setItem('galaxy_orders', JSON.stringify(orders));
        closeModal();
        renderDashboard(); // Refresh
        alert('Payment processed and balances updated.');
    }
}

// Utility
function clearAllData() {
    if (confirm('Are you sure you want to delete all order data? This cannot be undone.')) {
        localStorage.removeItem('galaxy_orders');
        renderDashboard();
    }
}
