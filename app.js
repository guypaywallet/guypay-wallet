// Setup Supabase
const SUPABASE_URL = "https://ueizwpxulomgmqqpvdsj.supabase.co";
const SUPABASE_KEY = "sb_publishable_8KeUWdv6hCRDw4J5vPeGkA_jLHsyMTF";

// Initialize Supabase globally so buttons can access it
window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// --- NAVIGATION ---
window.showScreen = function(screenId, btnElement) {
    document.querySelectorAll('.page-view').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');

    if (btnElement) {
        document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
        btnElement.classList.add('active');
    }
};

function showMainApp(email) {
    document.getElementById('auth-screen').style.display = 'none';
    document.getElementById('register-screen').style.display = 'none';
    document.getElementById('main-app').style.display = 'block';
    document.getElementById('bottom-nav').style.display = 'grid';
    document.getElementById('user-email-display').innerText = email;
    document.getElementById('profile-email').innerText = "@" + email.split('@')[0];
}

function showAuthScreen() {
    document.getElementById('auth-screen').style.display = 'block';
    document.getElementById('register-screen').style.display = 'none';
    document.getElementById('main-app').style.display = 'none';
    document.getElementById('bottom-nav').style.display = 'none';
}

// --- REGISTER LOGIC ---
window.doSignup = async function() {
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    const statusText = document.getElementById('reg-status');

    if (!email || !password) {
        statusText.innerText = "Please fill in all fields.";
        return;
    }

    statusText.style.color = "yellow";
    statusText.innerText = "Connecting to Supabase...";

    try {
        // 1. Try to create the user
        const { data, error } = await window.supabaseClient.auth.signUp({
            email: email,
            password: password,
        });

        if (error) {
            // Show the exact error from Supabase
            statusText.style.color = "red";
            statusText.innerText = "Error: " + error.message;
        } else {
            // Success!
            statusText.style.color = "green";
            statusText.innerText = "Success! Logging you in...";
            setTimeout(() => { showMainApp(data.user.email); }, 1000);
        }
    } catch (err) {
        statusText.style.color = "red";
        statusText.innerText = "System Error: " + err.message;
    }
};

// --- LOGIN LOGIC ---
window.doLogin = async function() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const statusText = document.getElementById('login-status');

    if (!email || !password) {
        statusText.innerText = "Please fill in all fields.";
        return;
    }

    statusText.style.color = "yellow";
    statusText.innerText = "Checking credentials...";

    try {
        const { data, error } = await window.supabaseClient.auth.signInWithPassword({ email, password });

        if (error) {
            statusText.style.color = "red";
            statusText.innerText = "Error: " + error.message;
        } else {
            statusText.style.color = "green";
            statusText.innerText = "Success!";
            setTimeout(() => { showMainApp(data.user.email); }, 500);
        }
    } catch (err) {
        statusText.style.color = "red";
        statusText.innerText = "System Error: " + err.message;
    }
};

// --- LOGOUT LOGIC ---
window.handleLogout = async function() {
    await window.supabaseClient.auth.signOut();
    showAuthScreen();
};

// --- INITIALIZATION ---
async function checkUserSession() {
    try {
        const { data: { session } } = await window.supabaseClient.auth.getSession();
        if (session) showMainApp(session.user.email);
        else showAuthScreen();
    } catch (e) {
        showAuthScreen();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    checkUserSession();
});