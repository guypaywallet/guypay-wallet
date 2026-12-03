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

// ==========================================
// SUPABASE AUTHENTICATION LOGIC
// ==========================================

const SUPABASE_URL = "https://ueizwpxulomgmqqpvdsj.supabase.co";
const SUPABASE_KEY = "sb_publishable_8KeUWdv6hCRDw4J5vPeGkA_jLHsyMTF";

// FIX: Changed variable name to supabaseClient to avoid conflict
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

async function checkUserSession() {
    const { data: { session } } = await supabaseClient.auth.getSession();
    if (session) {
        showMainApp(session.user.email);
    } else {
        showAuthScreen();
    }
}

function showMainApp(email) {
    document.getElementById('auth-screen').style.display = 'none';
    document.getElementById('main-app').style.display = 'block';
    document.getElementById('bottom-nav').style.display = 'grid';
    
    document.getElementById('user-email-display').innerText = email;
    document.getElementById('profile-email').innerText = "@" + email.split('@')[0];
}

function showAuthScreen() {
    document.getElementById('auth-screen').style.display = 'block';
    document.getElementById('main-app').style.display = 'none';
    document.getElementById('bottom-nav').style.display = 'none';
}

// Login Button
document.getElementById('btn-login').addEventListener('click', async () => {
    const email = document.getElementById('auth-email').value;
    const password = document.getElementById('auth-password').value;
    const btn = document.getElementById('btn-login');

    if (!email || !password) return alert("Please enter email and password");

    btn.innerText = "LOGGING IN...";
    btn.disabled = true;

    const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: password,
    });

    if (error) {
        alert("Login failed: " + error.message);
    } else {
        showMainApp(data.user.email);
    }

    btn.innerText = "LOG IN";
    btn.disabled = false;
});

// Signup Button
document.getElementById('btn-signup').addEventListener('click', async () => {
    const email = document.getElementById('auth-email').value;
    const password = document.getElementById('auth-password').value;
    const btn = document.getElementById('btn-signup');

    if (!email || !password) return alert("Please enter email and password");

    btn.innerText = "CREATING ACCOUNT...";
    btn.disabled = true;

    const { data, error } = await supabaseClient.auth.signUp({
        email: email,
        password: password,
    });

    if (error) {
        alert("Signup failed: " + error.message);
    } else {
        alert("Account created! Logging you in...");
        if (data.session) showMainApp(data.user.email);
        else alert("Please check your email to confirm your account.");
    }

    btn.innerText = "CREATE NEW ACCOUNT";
    btn.disabled = false;
});

// Logout Button
async function handleLogout() {
    await supabaseClient.auth.signOut();
    showAuthScreen();
}

// Run the session check when the page loads
window.addEventListener('DOMContentLoaded', () => {
    checkUserSession();
});

// 3. Handle the Buy Crypto Button (Placeholder for now)
document.getElementById('btn-buy-crypto').addEventListener('click', async () => {
    alert("Backend not connected yet! We will connect this to Quidax soon.");
});