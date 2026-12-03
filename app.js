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

// ==========================================
// SUPABASE AUTHENTICATION LOGIC
// ==========================================

// Your actual Supabase details
const SUPABASE_URL = "https://ueizwpxulomgmqqpvdsj.supabase.co";
const SUPABASE_KEY = "sb_publishable_8KeUWdv6hCRDw4J5vPeGkA_jLHsyMTF"; 

const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Check if user is already logged in when they open the app
async function checkUserSession() {
    const { data: { session } } = await supabase.auth.getSession();
    if (session) {
        // User is logged in
        showMainApp(session.user.email);
    } else {
        // User is NOT logged in
        showAuthScreen();
    }
}

function showMainApp(email) {
    document.getElementById('auth-screen').style.display = 'none';
    document.getElementById('main-app').style.display = 'block';
    document.getElementById('bottom-nav').style.display = 'grid';
    
    // Update UI with user's email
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

    const { data, error } = await supabase.auth.signInWithPassword({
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

    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
    });

    if (error) {
        alert("Signup failed: " + error.message);
    } else {
        alert("Account created! You can now log in (or you might be logged in automatically).");
        if (data.session) showMainApp(data.user.email);
    }

    btn.innerText = "CREATE NEW ACCOUNT";
    btn.disabled = false;
});

// Logout Button
async function handleLogout() {
    await supabase.auth.signOut();
    showAuthScreen();
}

// Run the session check when the page loads
checkUserSession();


// ==========================================
// APP FUNCTIONALITY (Deposit & Buy)
// ==========================================
document.getElementById('btn-deposit').addEventListener('click', () => {
    showScreen('deposit-screen');
});

document.getElementById('btn-buy-crypto').addEventListener('click', async () => {
    alert("Backend not connected yet! We will connect this to Quidax soon.");
});