/* =========================================================
AI FITNESS COACH
LOGIN.JS
========================================================= */

/* =========================================================
FIREBASE
========================================================= */

const auth = firebase.auth();

const googleProvider =
new firebase.auth.GoogleAuthProvider();

/* =========================================================
ADMIN EMAIL
========================================================= */

const ADMIN_EMAIL =
"wahababbasi1@gmail.com";

/* =========================================================
ELEMENTS
========================================================= */

const loginForm =
document.getElementById("loginForm");

const emailInput =
document.getElementById("email");

const passwordInput =
document.getElementById("password");

const loginBtn =
document.getElementById("loginBtn");

const googleLoginBtn =
document.getElementById("googleLogin");

const passwordToggle =
document.getElementById("passwordToggle");

const forgotPasswordBtn =
document.getElementById("forgotPassword");

const rememberCheckbox =
document.getElementById("remember");

const emailError =
document.getElementById("emailError");

const passwordError =
document.getElementById("passwordError");

/* =========================================================
TOASTIFY
========================================================= */

function showToastify(
message,
type = "error"
) {

if (
    typeof Toastify === "undefined"
) {

    alert(message);

    return;
}


let background =
    "linear-gradient(135deg, #ff5c77, #d93655)";


if (type === "success") {

    background =
        "linear-gradient(135deg, #22d3a6, #129b7b)";
}


Toastify({

    text: message,

    duration: 3000,

    gravity: "top",

    position: "right",

    close: true,

    stopOnFocus: true,

    style: {

        background: background,

        borderRadius: "14px",

        padding: "13px 18px",

        fontSize: "13px",

        fontWeight: "600",

        boxShadow:
            "0 12px 35px rgba(0,0,0,.3)"
    }

}).showToast();

}

/* =========================================================
ERROR HELPERS
========================================================= */

function clearErrors() {

if (emailError) {

    emailError.textContent =
        "";
}


if (passwordError) {

    passwordError.textContent =
        "";
}

}

function showEmailError(message) {

if (emailError) {

    emailError.textContent =
        message;
}

}

function showPasswordError(message) {

if (passwordError) {

    passwordError.textContent =
        message;
}

}

/* =========================================================
EMAIL VALIDATION
========================================================= */

function isValidEmail(email) {

const emailRegex =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

return emailRegex.test(email);

}

/* =========================================================
LOGIN BUTTON LOADING
========================================================= */

function setLoginLoading(
loading
) {

if (!loginBtn) {

    return;
}


const buttonText =
    loginBtn.querySelector(
        ".btn-text"
    );

const loader =
    loginBtn.querySelector(
        ".btn-loader"
    );

const arrow =
    loginBtn.querySelector(
        ".btn-arrow"
    );


if (loading) {

    loginBtn.disabled =
        true;

    loginBtn.style.pointerEvents =
        "none";

    loginBtn.style.opacity =
        "0.7";


    if (buttonText) {

        buttonText.textContent =
            "Signing in...";
    }


    if (loader) {

        loader.style.display =
            "inline-flex";
    }


    if (arrow) {

        arrow.style.display =
            "none";
    }


} else {

    loginBtn.disabled =
        false;

    loginBtn.style.pointerEvents =
        "auto";

    loginBtn.style.opacity =
        "1";


    if (buttonText) {

        buttonText.textContent =
            "Sign In";
    }


    if (loader) {

        loader.style.display =
            "none";
    }


    if (arrow) {

        arrow.style.display =
            "inline-flex";
    }
}

}

/* =========================================================
GOOGLE BUTTON LOADING
========================================================= */

function setGoogleLoading(
loading
) {

if (!googleLoginBtn) {

    return;
}


if (loading) {

    googleLoginBtn.disabled =
        true;

    googleLoginBtn.style.pointerEvents =
        "none";

    googleLoginBtn.style.opacity =
        "0.7";


    googleLoginBtn.dataset.oldHTML =
        googleLoginBtn.innerHTML;


    googleLoginBtn.innerHTML =
        `
        <i class="ri-loader-4-line ri-spin"></i>
        Connecting...
        `;


} else {

    googleLoginBtn.disabled =
        false;

    googleLoginBtn.style.pointerEvents =
        "auto";

    googleLoginBtn.style.opacity =
        "1";


    googleLoginBtn.innerHTML =
        googleLoginBtn.dataset.oldHTML ||
        `
        <span class="google-icon">G</span>
        Continue with Google
        `;
}

}

/* =========================================================
REDIRECT USER
========================================================= */

function redirectUser(
user
) {

if (!user) {

    showToastify(
        "Unable to identify your account."
    );

    return;
}


const userEmail =
    user.email
        ? user.email
            .trim()
            .toLowerCase()
        : "";


console.log(
    "Authenticated user:",
    userEmail
);


/* =====================================================
   ADMIN
===================================================== */

if (
    userEmail ===
    ADMIN_EMAIL.toLowerCase()
) {

    showToastify(
        "Welcome back, Admin!",
        "success"
    );


    setTimeout(() => {

        window.location.href =
            "./admin.html";

    }, 700);


    return;
}


/* =====================================================
   NORMAL USER
===================================================== */

showToastify(
    "Login successful!",
    "success"
);


setTimeout(() => {

    window.location.href =
        "./onboarding.html";

}, 700);

}

/* =========================================================
EMAIL / PASSWORD LOGIN
========================================================= */

if (loginForm) {

loginForm.addEventListener(
    "submit",
    async (event) => {

        event.preventDefault();


        clearErrors();


        const email =
            emailInput
                ? emailInput.value
                    .trim()
                    .toLowerCase()
                : "";


        const password =
            passwordInput
                ? passwordInput.value
                : "";


        /* -------------------------------------------------
           EMAIL EMPTY
        ------------------------------------------------- */

        if (!email) {

            showEmailError(
                "Please enter your email."
            );


            showToastify(
                "Please enter your email."
            );


            if (emailInput) {

                emailInput.focus();
            }


            return;
        }


        /* -------------------------------------------------
           EMAIL INVALID
        ------------------------------------------------- */

        if (
            !isValidEmail(email)
        ) {

            showEmailError(
                "Please enter a valid email address."
            );


            showToastify(
                "Please enter a valid email address."
            );


            if (emailInput) {

                emailInput.focus();
            }


            return;
        }


        /* -------------------------------------------------
           PASSWORD EMPTY
        ------------------------------------------------- */

        if (!password) {

            showPasswordError(
                "Please enter your password."
            );


            showToastify(
                "Please enter your password."
            );


            if (passwordInput) {

                passwordInput.focus();
            }


            return;
        }


        /* -------------------------------------------------
           PASSWORD LENGTH
        ------------------------------------------------- */

        if (
            password.length < 6
        ) {

            showPasswordError(
                "Password must contain at least 6 characters."
            );


            showToastify(
                "Password must contain at least 6 characters."
            );


            if (passwordInput) {

                passwordInput.focus();
            }


            return;
        }


        /* -------------------------------------------------
           START LOADING
        ------------------------------------------------- */

        setLoginLoading(true);


        try {

            const result =
                await auth
                    .signInWithEmailAndPassword(
                        email,
                        password
                    );


            const user =
                result.user;


            console.log(
                "Email login successful:",
                user.email
            );


            redirectUser(
                user
            );


        } catch (error) {

            console.error(
                "Firebase Login Error:",
                error
            );


            let message =
                "Login failed. Please try again.";


            switch (
                error.code
            ) {


                case "auth/invalid-email":

                    message =
                        "Invalid email address.";

                    break;


                case "auth/user-not-found":

                    message =
                        "No account found with this email.";

                    break;


                case "auth/wrong-password":

                    message =
                        "Incorrect password.";

                    break;


                case "auth/invalid-credential":

                    message =
                        "Incorrect email or password.";

                    break;


                case "auth/user-disabled":

                    message =
                        "This account has been disabled.";

                    break;


                case "auth/too-many-requests":

                    message =
                        "Too many login attempts. Please try again later.";

                    break;


                case "auth/network-request-failed":

                    message =
                        "Network error. Check your internet connection.";

                    break;


                default:

                    message =
                        error.message ||
                        message;

                    break;
            }


            showToastify(
                message
            );


            setLoginLoading(
                false
            );
        }

    }
);

}

/* =========================================================
GOOGLE LOGIN
========================================================= */

if (googleLoginBtn) {

googleLoginBtn.addEventListener(
    "click",
    async (event) => {

        event.preventDefault();


        setGoogleLoading(
            true
        );


        try {

            const result =
                await auth
                    .signInWithPopup(
                        googleProvider
                    );


            const user =
                result.user;


            if (!user) {

                throw new Error(
                    "Google account could not be identified."
                );
            }


            console.log(
                "Google login successful:",
                user.email
            );


            redirectUser(
                user
            );


        } catch (error) {

            console.error(
                "Google Login Error:",
                error
            );


            let message =
                "Google login failed.";


            switch (
                error.code
            ) {


                case "auth/popup-closed-by-user":

                    message =
                        "Google login was cancelled.";

                    break;


                case "auth/popup-blocked":

                    message =
                        "Popup was blocked. Please allow popups.";

                    break;


                case "auth/cancelled-popup-request":

                    message =
                        "Google login request was cancelled.";

                    break;


                case "auth/account-exists-with-different-credential":

                    message =
                        "An account already exists with another login method.";

                    break;


                case "auth/unauthorized-domain":

                    message =
                        "This website domain is not authorized in Firebase.";

                    break;


                case "auth/network-request-failed":

                    message =
                        "Network error. Check your internet connection.";

                    break;


                default:

                    message =
                        error.message ||
                        message;

                    break;
            }


            showToastify(
                message
            );


            setGoogleLoading(
                false
            );
        }

    }
);

}

/* =========================================================
SHOW / HIDE PASSWORD
========================================================= */

if (passwordToggle) {

passwordToggle.addEventListener(
    "click",
    () => {

        if (!passwordInput) {

            return;
        }


        const icon =
            passwordToggle.querySelector(
                "i"
            );


        if (
            passwordInput.type ===
            "password"
        ) {

            passwordInput.type =
                "text";


            if (icon) {

                icon.className =
                    "ri-eye-off-line";
            }


        } else {

            passwordInput.type =
                "password";


            if (icon) {

                icon.className =
                    "ri-eye-line";
            }
        }

    }
);

}

/* =========================================================
FORGOT PASSWORD
========================================================= */

if (forgotPasswordBtn) {

forgotPasswordBtn.addEventListener(
    "click",
    async () => {

        const email =
            emailInput
                ? emailInput.value
                    .trim()
                : "";


        if (!email) {

            showToastify(
                "Enter your email first."
            );


            if (emailInput) {

                emailInput.focus();
            }


            return;
        }


        if (
            !isValidEmail(email)
        ) {

            showToastify(
                "Enter a valid email address."
            );


            if (emailInput) {

                emailInput.focus();
            }


            return;
        }


        try {

            await auth.sendPasswordResetEmail(
                email
            );


            showToastify(
                "Password reset email sent!",
                "success"
            );


        } catch (error) {

            console.error(
                "Password Reset Error:",
                error
            );


            let message =
                "Unable to send reset email.";


            switch (
                error.code
            ) {


                case "auth/user-not-found":

                    message =
                        "No account found with this email.";

                    break;


                case "auth/invalid-email":

                    message =
                        "Invalid email address.";

                    break;


                case "auth/network-request-failed":

                    message =
                        "Network error. Check your internet.";

                    break;


                default:

                    message =
                        error.message ||
                        message;
            }


            showToastify(
                message
            );
        }

    }
);

}

/* =========================================================
REMOVE ERROR WHILE TYPING
========================================================= */

if (emailInput) {

emailInput.addEventListener(
    "input",
    () => {

        if (emailError) {

            emailError.textContent =
                "";
        }

    }
);

}

if (passwordInput) {

passwordInput.addEventListener(
    "input",
    () => {

        if (passwordError) {

            passwordError.textContent =
                "";
        }

    }
);

}

/* =========================================================
ENTER KEY
========================================================= */

if (passwordInput) {

passwordInput.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Enter"
        ) {

            event.preventDefault();


            if (loginForm) {

                loginForm.requestSubmit();
            }
        }

    }
);

}

/* =========================================================
FIREBASE AUTH STATE
========================================================= */

auth.onAuthStateChanged(
(user) => {

    if (user) {

        console.log(
            "Firebase Auth:",
            user.email
        );

    } else {

        console.log(
            "No authenticated user."
        );
    }

}

);

/* =========================================================
INITIALIZATION
========================================================= */

console.log(
"AI Fitness Coach Login initialized successfully."
);