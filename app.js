// DEBUG: Show errors on screen
window.onerror = function(message, source, lineno, colno, error) {
    const debugBox = document.getElementById('debug-box');
    const debugText = document.getElementById('debug-text');
    if(debugBox && debugText) {
        debugBox.style.display = 'block';
        debugText.innerText = message + " (Line " + lineno + ")";
    }
    return false;
};

// Define Supabase details
const SUPABASE_URL = "https://ueizwpxulomgmqqpvdsj.supabase.co";
const SUPABASE_KEY = "sb_publishable_8KeUWdv6hCRDw4J5vPeGkA_jLHsyMTF";

// Initialize Supabase (Using a different name to avoid conflicts)
let supabaseClient;
try {
    supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
} catch (e) {
    document.getElementById('debug-box').style.display = 'block';
    document.getElementById('debug-text').innerText = "Supabase Init Error: " + e.message;
}

// --- SCREEN NAVIGATION ---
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

// --- AUTHENTICATION ACTIONS ---
window.doLogin = async function() {
    try {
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
    } catch (e) {
        alert("JS Error: " + e.message);
    }
};

window.doSignup = async function() {
    try {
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
            alert("Account created successfully!");
            if (data.session) showMainApp(data.user.email);
            else alert("Check your email to confirm.");
        }

        btn.innerText = "CREATE NEW ACCOUNT";
        btn.disabled = false;
    } catch (e) {
        alert("JS Error: " + e.message);
    }
};

window.handleLogout = async function() {
    await supabaseClient.auth.signOut();
    showAuthScreen();
};

// --- INITIALIZATION ---
async function checkUserSession() {
    try {
        const { data: { session } } = await supabaseClient.auth.getSession();
        if (session) {
            showMainApp(session.user.email);
        } else {
            showAuthScreen();
        }
    } catch (e) {
        console.log("Session check error: ", e);
    }
}

// --- OTHER BUTTONS ---
window.buyCrypto = function() {
    alert("Backend not connected yet! We will connect this to Quidax soon.");
};

// Run session check when script loads
document.addEventListener('DOMContentLoaded', () => {
    checkUserSession();
});