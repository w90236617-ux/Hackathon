/* =========================================================
AI FITNESS COACH
SIGNUP.JS
========================================================= */

/* =========================================================
FIREBASE
========================================================= */

const auth = firebase.auth();

const googleProvider =
new firebase.auth.GoogleAuthProvider();

/* =========================================================
ELEMENTS
========================================================= */

const signupForm =
document.getElementById("signupForm");

const nameInput =
document.getElementById("name");

const emailInput =
document.getElementById("email");

const passwordInput =
document.getElementById("password");

const confirmPasswordInput =
document.getElementById("confirmPassword");

const termsCheckbox =
document.getElementById("terms");

const signupBtn =
document.getElementById("signupBtn");

const googleSignupBtn =
document.getElementById("googleSignup");

const passwordToggle =
document.getElementById("passwordToggle");

const confirmPasswordToggle =
document.getElementById(
"confirmPasswordToggle"
);

/* =========================================================
ERROR ELEMENTS
========================================================= */

const nameError =
document.getElementById("nameError");

const emailError =
document.getElementById("emailError");

const passwordError =
document.getElementById("passwordError");

const confirmPasswordError =
document.getElementById(
"confirmPasswordError"
);

const termsError =
document.getElementById("termsError");

/* =========================================================
PASSWORD STRENGTH
========================================================= */

const strengthBars =
document.querySelectorAll(
".strength-bars span"
);

const strengthText =
document.getElementById(
"strengthText"
);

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
            "0 10px 35px rgba(0,0,0,.3)"
    }

}).showToast();

}

/* =========================================================
CLEAR ERRORS
========================================================= */

function clearErrors() {

if (nameError) {
    nameError.textContent = "";
}

if (emailError) {
    emailError.textContent = "";
}

if (passwordError) {
    passwordError.textContent = "";
}

if (confirmPasswordError) {
    confirmPasswordError.textContent = "";
}

if (termsError) {
    termsError.textContent = "";
}

}

/* =========================================================
SHOW ERROR
========================================================= */

function showError(
element,
message
) {

if (element) {

    element.textContent =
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
PASSWORD STRENGTH
========================================================= */

function checkPasswordStrength(
password
) {

let score = 0;


if (!password) {

    score = 0;

} else {

    if (password.length >= 6) {
        score++;
    }

    if (password.length >= 10) {
        score++;
    }

    if (/[A-Z]/.test(password)) {
        score++;
    }

    if (/[0-9]/.test(password)) {
        score++;
    }

    if (/[^A-Za-z0-9]/.test(password)) {
        score++;
    }
}


/* Reset bars */

strengthBars.forEach((bar) => {

    bar.classList.remove(
        "active",
        "weak",
        "medium",
        "strong"
    );

});


if (!password) {

    if (strengthText) {

        strengthText.textContent =
            "Password strength";
    }

    return;
}


let text =
    "Weak";

let strengthClass =
    "weak";


if (score >= 4) {

    text =
        "Strong";

    strengthClass =
        "strong";

} else if (score >= 2) {

    text =
        "Medium";

    strengthClass =
        "medium";
}


strengthBars.forEach(
    (bar, index) => {

        if (
            index < score
        ) {

            bar.classList.add(
                "active",
                strengthClass
            );
        }

    }
);


if (strengthText) {

    strengthText.textContent =
        text;
}

}

/* =========================================================
PASSWORD TOGGLE
========================================================= */

function togglePassword(
input,
button
) {

if (!input || !button) {
    return;
}


const icon =
    button.querySelector("i");


if (input.type === "password") {

    input.type = "text";


    if (icon) {

        icon.className =
            "ri-eye-off-line";
    }

} else {

    input.type = "password";


    if (icon) {

        icon.className =
            "ri-eye-line";
    }
}

}

if (passwordToggle) {

passwordToggle.addEventListener(
    "click",
    () => {

        togglePassword(
            passwordInput,
            passwordToggle
        );

    }
);

}

if (confirmPasswordToggle) {

confirmPasswordToggle.addEventListener(
    "click",
    () => {

        togglePassword(
            confirmPasswordInput,
            confirmPasswordToggle
        );

    }
);

}

/* =========================================================
PASSWORD INPUT
========================================================= */

if (passwordInput) {

passwordInput.addEventListener(
    "input",
    () => {

        checkPasswordStrength(
            passwordInput.value
        );

        if (passwordError) {

            passwordError.textContent =
                "";
        }

    }
);

}

/* =========================================================
CONFIRM PASSWORD
========================================================= */

if (confirmPasswordInput) {

confirmPasswordInput.addEventListener(
    "input",
    () => {

        if (confirmPasswordError) {

            confirmPasswordError.textContent =
                "";
        }

    }
);

}

/* =========================================================
INPUT ERROR CLEAR
========================================================= */

if (nameInput) {

nameInput.addEventListener(
    "input",
    () => {

        if (nameError) {

            nameError.textContent =
                "";
        }

    }
);

}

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

/* =========================================================
VALIDATE FORM
========================================================= */

function validateForm() {

clearErrors();


const name =
    nameInput
        ? nameInput.value.trim()
        : "";


const email =
    emailInput
        ? emailInput.value.trim()
        : "";


const password =
    passwordInput
        ? passwordInput.value
        : "";


const confirmPassword =
    confirmPasswordInput
        ? confirmPasswordInput.value
        : "";


let valid = true;


/* -----------------------------------------------------
   NAME
----------------------------------------------------- */

if (!name) {

    showError(
        nameError,
        "Please enter your full name."
    );

    valid = false;

} else if (name.length < 2) {

    showError(
        nameError,
        "Name must contain at least 2 characters."
    );

    valid = false;
}


/* -----------------------------------------------------
   EMAIL
----------------------------------------------------- */

if (!email) {

    showError(
        emailError,
        "Please enter your email."
    );

    valid = false;

} else if (!isValidEmail(email)) {

    showError(
        emailError,
        "Please enter a valid email address."
    );

    valid = false;
}


/* -----------------------------------------------------
   PASSWORD
----------------------------------------------------- */

if (!password) {

    showError(
        passwordError,
        "Please create a password."
    );

    valid = false;

} else if (password.length < 6) {

    showError(
        passwordError,
        "Password must contain at least 6 characters."
    );

    valid = false;
}


/* -----------------------------------------------------
   CONFIRM PASSWORD
----------------------------------------------------- */

if (!confirmPassword) {

    showError(
        confirmPasswordError,
        "Please confirm your password."
    );

    valid = false;

} else if (
    password !== confirmPassword
) {

    showError(
        confirmPasswordError,
        "Passwords do not match."
    );

    valid = false;
}


/* -----------------------------------------------------
   TERMS
----------------------------------------------------- */

if (
    termsCheckbox &&
    !termsCheckbox.checked
) {

    showError(
        termsError,
        "Please accept the Terms and Privacy Policy."
    );

    valid = false;
}


return valid;

}

/* =========================================================
SIGNUP BUTTON LOADING
========================================================= */

function setSignupLoading(
loading
) {

if (!signupBtn) {
    return;
}


const text =
    signupBtn.querySelector(
        ".btn-text"
    );

const loader =
    signupBtn.querySelector(
        ".btn-loader"
    );

const arrow =
    signupBtn.querySelector(
        ".btn-arrow"
    );


if (loading) {

    signupBtn.disabled = true;

    signupBtn.style.pointerEvents =
        "none";

    signupBtn.style.opacity =
        "0.7";


    if (text) {

        text.textContent =
            "Creating...";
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

    signupBtn.disabled = false;

    signupBtn.style.pointerEvents =
        "auto";

    signupBtn.style.opacity =
        "1";


    if (text) {

        text.textContent =
            "Create Account";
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

if (!googleSignupBtn) {
    return;
}


if (loading) {

    googleSignupBtn.disabled =
        true;

    googleSignupBtn.dataset.oldHTML =
        googleSignupBtn.innerHTML;

    googleSignupBtn.innerHTML =
        `
        <i class="ri-loader-4-line ri-spin"></i>
        Connecting...
        `;

    googleSignupBtn.style.pointerEvents =
        "none";

    googleSignupBtn.style.opacity =
        "0.7";

} else {

    googleSignupBtn.disabled =
        false;

    googleSignupBtn.innerHTML =
        googleSignupBtn.dataset.oldHTML ||
        `
        <span class="google-icon">G</span>
        Continue with Google
        `;

    googleSignupBtn.style.pointerEvents =
        "auto";

    googleSignupBtn.style.opacity =
        "1";
}

}

/* =========================================================
SAVE USER PROFILE TO REALTIME DATABASE
========================================================= */

async function saveUserProfile(
user,
name
) {

if (!user) {
    return;
}


try {

    const database =
        firebase.database();


    await database
        .ref(
            "users/" +
            user.uid
        )
        .set({

            uid:
                user.uid,

            name:
                name || user.displayName || "",

            email:
                user.email || "",

            role:
                user.email &&
                user.email.toLowerCase() ===
                "wahababbasi1@gmail.com"
                    ? "admin"
                    : "user",

            createdAt:
                firebase.database.ServerValue.TIMESTAMP,

            onboardingCompleted:
                false
        });


    console.log(
        "User profile saved."
    );


} catch (error) {

    console.error(
        "Realtime Database Error:",
        error
    );

    /*
       Signup should not fail just because
       profile saving fails.
    */
}

}

/* =========================================================
EMAIL SIGNUP
========================================================= */

if (signupForm) {

signupForm.addEventListener(
    "submit",
    async (event) => {

        event.preventDefault();


        const valid =
            validateForm();


        if (!valid) {

            showToastify(
                "Please fix the highlighted fields."
            );

            return;
        }


        const name =
            nameInput.value.trim();

        const email =
            emailInput.value
                .trim()
                .toLowerCase();

        const password =
            passwordInput.value;


        setSignupLoading(true);


        try {

            /* ---------------------------------------------
               CREATE FIREBASE ACCOUNT
            --------------------------------------------- */

            const result =
                await auth.createUserWithEmailAndPassword(
                    email,
                    password
                );


            const user =
                result.user;


            /* ---------------------------------------------
               UPDATE DISPLAY NAME
            --------------------------------------------- */

            if (
                user &&
                name
            ) {

                try {

                    await user.updateProfile({

                        displayName:
                            name

                    });

                } catch (profileError) {

                    console.warn(
                        "Display name update failed:",
                        profileError
                    );
                }
            }


            /* ---------------------------------------------
               SAVE DATABASE PROFILE
            --------------------------------------------- */

            await saveUserProfile(
                user,
                name
            );


            /* ---------------------------------------------
               SUCCESS
            --------------------------------------------- */

            showToastify(
                "Account created successfully!",
                "success"
            );


            setTimeout(() => {

                /*
                   After signup we send the user
                   to login instead of automatically
                   entering onboarding.
                */

                window.location.href =
                    "./login.html";

            }, 900);


        } catch (error) {

            console.error(
                "SIGNUP ERROR:",
                error
            );


            let message =
                "Unable to create account. Please try again.";


            switch (error.code) {

                case "auth/email-already-in-use":

                    message =
                        "This email is already registered. Please login.";

                    break;


                case "auth/invalid-email":

                    message =
                        "Please enter a valid email address.";

                    break;


                case "auth/weak-password":

                    message =
                        "Password is too weak.";

                    break;


                case "auth/operation-not-allowed":

                    message =
                        "Email/password authentication is disabled in Firebase.";

                    break;


                case "auth/network-request-failed":

                    message =
                        "Network error. Please check your internet connection.";

                    break;


                case "auth/too-many-requests":

                    message =
                        "Too many attempts. Please try again later.";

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


            setSignupLoading(false);
        }

    }
);

}

/* =========================================================
GOOGLE SIGNUP
========================================================= */

if (googleSignupBtn) {

googleSignupBtn.addEventListener(
    "click",
    async (event) => {

        event.preventDefault();


        setGoogleLoading(true);


        try {

            const result =
                await auth.signInWithPopup(
                    googleProvider
                );


            const user =
                result.user;


            if (!user) {

                throw new Error(
                    "Google account could not be identified."
                );
            }


            /* ---------------------------------------------
               SAVE GOOGLE USER
            --------------------------------------------- */

            await saveUserProfile(
                user,
                user.displayName || ""
            );


            /* ---------------------------------------------
               ADMIN CHECK
            --------------------------------------------- */

            if (
                user.email &&
                user.email
                    .trim()
                    .toLowerCase() ===
                "wahababbasi1@gmail.com"
            ) {

                showToastify(
                    "Welcome Admin!",
                    "success"
                );


                setTimeout(() => {

                    window.location.href =
                        "./admin.html";

                }, 800);


                return;
            }


            /* ---------------------------------------------
               NORMAL USER
            --------------------------------------------- */

            showToastify(
                "Google account connected successfully!",
                "success"
            );


            setTimeout(() => {

                window.location.href =
                    "./onboarding.html";

            }, 800);


        } catch (error) {

            console.error(
                "GOOGLE SIGNUP ERROR:",
                error
            );


            let message =
                "Google signup failed.";


            switch (error.code) {

                case "auth/popup-closed-by-user":

                    message =
                        "Google signup was cancelled.";

                    break;


                case "auth/popup-blocked":

                    message =
                        "Popup blocked. Please allow popups.";

                    break;


                case "auth/cancelled-popup-request":

                    message =
                        "Google signup request was cancelled.";

                    break;


                case "auth/account-exists-with-different-credential":

                    message =
                        "An account already exists with another login method.";

                    break;


                case "auth/network-request-failed":

                    message =
                        "Network error. Please check your internet.";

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


            setGoogleLoading(false);
        }

    }
);

}

/* =========================================================
ENTER KEY SUPPORT
========================================================= */

[
nameInput,
emailInput,
passwordInput,
confirmPasswordInput
].forEach((input) => {

if (!input) {
    return;
}


input.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Enter"
        ) {

            /*
               Don't submit while inside
               the form accidentally.
            */

            if (
                input ===
                confirmPasswordInput
            ) {

                event.preventDefault();


                if (signupForm) {

                    signupForm.requestSubmit();
                }
            }
        }

    }
);

});

/* =========================================================
INITIAL STATE
========================================================= */

if (strengthText) {

strengthText.textContent =
    "Password strength";

}

if (signupBtn) {

const loader =
    signupBtn.querySelector(
        ".btn-loader"
    );


if (loader) {

    loader.style.display =
        "none";
}

}

console.log(
"AI Fitness Coach Signup initialized successfully."
);