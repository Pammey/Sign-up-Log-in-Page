function showMessage(message, type) {
    const messageElement = document.getElementById("form-message");
    if (!messageElement) {
        return;
    }

    messageElement.textContent = message;
    messageElement.className = `form-message ${type ? `form-${type}` : ""}`;
}

function getErrorMessage(body) {
    if (typeof body?.detail === "string") {
        return body.detail;
    }

    if (Array.isArray(body?.detail)) {
        return body.detail.map((error) => error.msg).join(" ");
    }

    return "The request could not be completed. Please try again.";
}

async function postJson(url, payload) {
    const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });

    let body;
    try {
        body = await response.json();
    } catch {
        body = null;
    }

    if (!response.ok) {
        throw new Error(getErrorMessage(body));
    }

    return body;
}

function setFormBusy(form, busy, busyText) {
    const button = form.querySelector('button[type="submit"]');
    if (!button) {
        return;
    }

    if (busy) {
        button.dataset.originalText = button.textContent;
        button.textContent = busyText;
        button.disabled = true;
    } else {
        button.textContent = button.dataset.originalText || button.textContent;
        button.disabled = false;
    }
}

const signupForm = document.getElementById("signup-form");
if (signupForm) {
    signupForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const formData = new FormData(signupForm);
        const password = formData.get("password");
        if (password !== formData.get("confirm_password")) {
            showMessage("The passwords do not match.", "error");
            signupForm.elements.confirm_password.focus();
            return;
        }

        setFormBusy(signupForm, true, "Creating account...");
        showMessage("");

        try {
            await postJson("/register", {
                name: String(formData.get("fullname")).trim(),
                email: String(formData.get("email")).trim(),
                password,
            });
            showMessage("Account created. You can now sign in.", "success");
            signupForm.reset();
        } catch (error) {
            showMessage(error.message, "error");
        } finally {
            setFormBusy(signupForm, false);
        }
    });
}

const loginForm = document.getElementById("login-form");
if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const formData = new FormData(loginForm);
        setFormBusy(loginForm, true, "Signing in...");
        showMessage("");

        try {
            await postJson("/login", {
                email: String(formData.get("email")).trim(),
                password: formData.get("password"),
            });
            showMessage("Login successful.", "success");
        } catch (error) {
            showMessage(error.message, "error");
        } finally {
            setFormBusy(loginForm, false);
        }
    });
}