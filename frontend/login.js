const LOGIN_API =
    "https://a884530d-2535-4f36-883b-3096d75ad326.mock.pstmn.io/api/auth/login";

const REGISTER_API =
    "https://a884530d-2535-4f36-883b-3096d75ad326.mock.pstmn.io/register";


const loginSection = document.getElementById("loginSection");
const registerSection = document.getElementById("registerSection");

document.getElementById("goRegister").onclick = () => {
    loginSection.classList.add("hidden");
    registerSection.classList.remove("hidden");
    document.getElementById("loginMsg").textContent = "";
};

document.getElementById("goLogin").onclick = () => {
    registerSection.classList.add("hidden");
    loginSection.classList.remove("hidden");
    document.getElementById("registerMsg").textContent = "";
};


document.getElementById("loginForm").addEventListener("submit", async e => {
    e.preventDefault();

    const msg = document.getElementById("loginMsg");
    msg.textContent = "";
    msg.className = "message";

    const username = loginUsername.value.trim();
    const password = loginPassword.value.trim();

    if (!username || !password) {
        msg.textContent = "Please enter username and password.";
        msg.classList.add("error");
        return;
    }

    try {
        const res = await fetch(LOGIN_API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        });

        const data = await res.json();

        if (!res.ok) {
            msg.textContent = data.message || "Login failed.";
            msg.classList.add("error");
            return;
        }


        localStorage.setItem("authToken", data.token || "mock-token");
        localStorage.setItem("user", JSON.stringify({ username }));

        msg.textContent = data.message || "Login successful 🎉 Redirecting...";
        msg.classList.add("success");

        console.log("LOGIN SUCCESS → Redirecting to homepage");

        window.location.replace("homepage.html");

    } catch (err) {
        console.error(err);
        msg.textContent = "Network error. Please try again.";
        msg.classList.add("error");
    }
});

document.getElementById("registerForm").addEventListener("submit", async e => {
    e.preventDefault();

    const msg = document.getElementById("registerMsg");
    msg.textContent = "";
    msg.className = "message";

    const username = regUsername.value.trim();
    const password = regPassword.value.trim();
    const confirm = regConfirmPassword.value.trim();

    if (!username || !password || !confirm) {
        msg.textContent = "All fields are required.";
        msg.classList.add("error");
        return;
    }

    if (password !== confirm) {
        msg.textContent = "Passwords do not match.";
        msg.classList.add("error");
        return;
    }

    try {
        const res = await fetch(REGISTER_API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password })
        });

        const data = await res.json();

        if (!res.ok) {
            msg.textContent = data.message || "Registration failed.";
            msg.classList.add("error");
            return;
        }

        msg.textContent = data.message || "Registration successful 🌿 You can now log in.";
        msg.classList.add("success");


        setTimeout(() => {
            registerSection.classList.add("hidden");
            loginSection.classList.remove("hidden");
        }, 1200);

    } catch (err) {
        console.error(err);
        msg.textContent = "Network error. Please try again.";
        msg.classList.add("error");
    }
});

