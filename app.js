// 1. Function to switch between screens and highlight active tab
function showScreen(screenId, btnElement) {
    document.querySelectorAll('.page-view').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');

    if (btnElement) {
        document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
        btnElement.classList.add('active');
    }

    const app = document.querySelector('.app');
    if (app) app.scrollTop = 0;
}

// 2. Handle the Deposit Button
document.getElementById('btn-deposit').addEventListener('click', () => {
    showScreen('deposit-screen');
});

// 3. Handle the Buy Crypto Button (Backend Connection)
document.getElementById('btn-buy-crypto').addEventListener('click', async () => {
    const asset = document.getElementById('crypto-asset').value;
    const amountNGN = document.getElementById('amount-ngn').value;
    const walletAddress = document.getElementById('wallet-address').value;
    const pin = document.getElementById('tx-pin').value;

    if (!amountNGN || !walletAddress || !pin) {
        alert("Please fill all fields!");
        return;
    }

    const buyBtn = document.getElementById('btn-buy-crypto');
    buyBtn.innerText = "PROCESSING...";
    buyBtn.disabled = true;

    try {
        // This URL will change when we set up Supabase
        const response = await fetch('http://localhost:5000/api/buy-crypto', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                userId: "test-user-123", 
                asset: asset,
                amountNGN: Number(amountNGN),
                walletAddress: walletAddress,
                pin: pin
            })
        });

        const data = await response.json();

        if (response.ok) {
            alert("Success! Crypto sent to your wallet.");
            showScreen('home-screen');
        } else {
            alert("Error: " + data.error);
        }

    } catch (error) {
        alert("Network error. Make sure your backend is running.");
    } finally {
        buyBtn.innerText = "PURCHASE CRYPTO";
        buyBtn.disabled = false;
    }
});
