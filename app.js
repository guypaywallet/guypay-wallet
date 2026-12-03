const SUPABASE_URL = "https://ueizwpxulomgmqqpvdsj.supabase.co";
const SUPABASE_KEY = "sb_publishable_8KeUWdv6hCRDw4J5vPeGkA_jLHsyMTF";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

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
    const app = document.querySelector('.app');
    if (app) app.scrollTop = 0;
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

// --- LOGIN LOGIC ---
window.doLogin = async function() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    if (!email || !password) return alert("Please enter email and password");

    const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });

    if (error) {
        alert("Login failed: " + error.message);
    } else {
        showMainApp(data.user.email);
    }
};

// --- SIGNUP LOGIC ---
window.doSignup = async function() {
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    const referral = document.getElementById('reg-referral').value;

    if (!email || !password) return alert("Please enter email and password");

    // Note: We will save the referral code to the database later
    const { data, error } = await supabaseClient.auth.signUp({ email, password });

    if (error) {
        alert("Signup failed: " + error.message);
    } else {
        alert("Account created successfully! Logging you in...");
        if (data.session) showMainApp(data.user.email);
    }
};

// --- LOGOUT LOGIC ---
window.handleLogout = async function() {
    await supabaseClient.auth.signOut();
    showAuthScreen();
};

// --- INITIALIZATION ---
async function checkUserSession() {
    const { data: { session } } = await supabaseClient.auth.getSession();
    if (session) {
        showMainApp(session.user.email);
    } else {
        showAuthScreen();
    }
}

window.buyCrypto = function() {
    alert("Backend not connected yet!");
};

document.addEventListener('DOMContentLoaded', () => {
    checkUserSession();
});