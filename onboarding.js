/* =========================================================
   FITAI — ONBOARDING JS
   STABLE FIREBASE VERSION
========================================================= */


/* =========================================================
   HELPERS
========================================================= */

const $ = (selector) => document.querySelector(selector);

const $$ = (selector) => {
    return Array.from(document.querySelectorAll(selector));
};


/* =========================================================
   FIREBASE
========================================================= */

let auth = null;
let database = null;
let currentUser = null;
let authReady = false;

try {

    if (typeof firebase === "undefined") {

        throw new Error("Firebase SDK is not loaded.");

    }

    if (!firebase.apps || firebase.apps.length === 0) {

        throw new Error("Firebase app is not initialized.");

    }

    auth = firebase.auth();
    database = firebase.database();

    console.log("Firebase initialized successfully.");

} catch (error) {

    console.error("Firebase initialization error:", error);

}


/* =========================================================
   THEME
========================================================= */

const themeToggle = $("#themeToggle");
const themeIcon = $("#themeIcon");

function setTheme(theme) {

    document.documentElement.setAttribute(
        "data-theme",
        theme
    );

    localStorage.setItem(
        "aiFitnessTheme",
        theme
    );

    if (themeIcon) {

        themeIcon.className =
            theme === "dark"
                ? "ri-sun-line"
                : "ri-moon-line";

    }
}


const savedTheme =
    localStorage.getItem("aiFitnessTheme");

setTheme(
    savedTheme === "light"
        ? "light"
        : "dark"
);


if (themeToggle) {

    themeToggle.addEventListener(
        "click",
        function () {

            const currentTheme =
                document.documentElement.getAttribute(
                    "data-theme"
                );

            setTheme(
                currentTheme === "dark"
                    ? "light"
                    : "dark"
            );

        }
    );

}


/* =========================================================
   ELEMENTS
========================================================= */

const steps = $$(".step");

const progressBar =
    $("#progressBar");

const progressPercent =
    $("#progressPercent");

const currentStepElement =
    $("#currentStep");

const stepDots =
    $$(".step-dot");

const nextButton =
    $("#nextBtn");

const backButton =
    $("#backBtn");

const successScreen =
    $("#successScreen");

const navigation =
    $("#navigation");

const stepTitle =
    $("#stepTitle");


/* =========================================================
   VARIABLES
========================================================= */

let currentStep = 0;

let isSubmitting = false;

const stepTitles = [

    "Let's get to know you",

    "Your body stats",

    "What's your goal?",

    "How do you like to train?",

    "Let's personalize your nutrition"

];


/* =========================================================
   TOAST
========================================================= */

function showToast(message, type = "error") {

    if (typeof Toastify === "undefined") {

        alert(message);

        return;

    }

    const background =
        type === "success"
            ? "linear-gradient(135deg,#22d3a6,#129b7b)"
            : "linear-gradient(135deg,#ff5c77,#d93655)";


    Toastify({

        text: message,

        duration: 3500,

        gravity: "top",

        position: "right",

        close: true,

        stopOnFocus: true,

        style: {

            background: background,

            borderRadius: "14px",

            fontWeight: "600",

            boxShadow:
                "0 12px 35px rgba(0,0,0,.35)"

        }

    }).showToast();

}


/* =========================================================
   PROGRESS
========================================================= */

function updateProgress() {

    const total =
        steps.length || 5;

    const number =
        currentStep + 1;

    const percentage =
        Math.round(
            (number / total) * 100
        );


    if (progressBar) {

        progressBar.style.width =
            percentage + "%";

    }


    if (progressPercent) {

        progressPercent.textContent =
            percentage + "%";

    }


    if (currentStepElement) {

        currentStepElement.textContent =
            String(number).padStart(2, "0");

    }


    stepDots.forEach(
        function (dot, index) {

            dot.classList.toggle(
                "active",
                index <= currentStep
            );

        }
    );


    if (stepTitle) {

        stepTitle.textContent =
            stepTitles[currentStep] ||
            "Step " + number;

    }


    if (backButton) {

        backButton.style.visibility =
            currentStep === 0
                ? "hidden"
                : "visible";

    }


    if (nextButton) {

        const isLastStep =
            currentStep === total - 1;


        const text =
            nextButton.querySelector(
                "#nextText"
            );


        const icon =
            nextButton.querySelector("i");


        if (text) {

            text.textContent =
                isLastStep
                    ? "Create My Plan"
                    : "Continue";

        }


        if (icon) {

            icon.className =
                isLastStep
                    ? "ri-sparkling-2-line"
                    : "ri-arrow-right-line";

        }

    }

}


/* =========================================================
   SHOW STEP
========================================================= */

function showStep(index) {

    if (
        index < 0 ||
        index >= steps.length
    ) {

        return;

    }


    steps.forEach(
        function (step, stepIndex) {

            step.classList.toggle(
                "active",
                stepIndex === index
            );

            step.classList.remove(
                "exit-left",
                "exit-right"
            );

        }
    );


    currentStep = index;

    updateProgress();

}


/* =========================================================
   SELECTION SYSTEM
========================================================= */

function setupSelection(selector) {

    const elements =
        $$(selector);


    elements.forEach(
        function (element) {

            element.addEventListener(
                "click",
                function () {

                    elements.forEach(
                        function (item) {

                            item.classList.remove(
                                "selected"
                            );

                        }
                    );


                    element.classList.add(
                        "selected"
                    );

                }
            );

        }
    );

}


setupSelection(".gender-option");

setupSelection(".activity-option");

setupSelection(".goal-card");

setupSelection(".workout-card");

setupSelection(".frequency-option");

setupSelection(".diet-option");


/* =========================================================
   ERROR HELPERS
========================================================= */

function clearStepErrors(step) {

    if (!step) return;


    step.querySelectorAll(
        ".error-message"
    ).forEach(
        function (element) {

            element.textContent = "";

        }
    );


    step.querySelectorAll(
        ".input-error"
    ).forEach(
        function (element) {

            element.classList.remove(
                "input-error"
            );

        }
    );

}


function showInputError(input, message) {

    if (!input) {

        showToast(message);

        return;

    }


    input.classList.add(
        "input-error"
    );


    const group =
        input.closest(
            ".input-group"
        );


    if (!group) {

        showToast(message);

        return;

    }


    const error =
        group.querySelector(
            ".error-message"
        );


    if (error) {

        error.textContent =
            message;

    }

}


/* =========================================================
   STEP 1 VALIDATION
========================================================= */

function validateStepOne() {

    const step = steps[0];

    if (!step) return true;


    clearStepErrors(step);


    let valid = true;


    const name =
        $("#fullName");


    const age =
        $("#age");


    const gender =
        $(".gender-option.selected");


    if (
        !name ||
        !name.value.trim()
    ) {

        showInputError(
            name,
            "Please enter your name."
        );

        valid = false;

    }


    if (
        !age ||
        !age.value ||
        Number(age.value) < 13 ||
        Number(age.value) > 100
    ) {

        showInputError(
            age,
            "Please enter a valid age."
        );

        valid = false;

    }


    if (
        $$(".gender-option").length > 0 &&
        !gender
    ) {

        showToast(
            "Please select your gender."
        );

        valid = false;

    }


    return valid;

}


/* =========================================================
   STEP 2 VALIDATION
========================================================= */

function validateStepTwo() {

    const step = steps[1];

    if (!step) return true;


    clearStepErrors(step);


    let valid = true;


    const height =
        $("#height");


    const weight =
        $("#weight");


    const activity =
        $(".activity-option.selected");


    if (
        !height ||
        !height.value ||
        Number(height.value) < 80 ||
        Number(height.value) > 250
    ) {

        showToast(
            "Please enter a valid height between 80 and 250 cm."
        );

        valid = false;

    }


    if (
        !weight ||
        !weight.value ||
        Number(weight.value) < 20 ||
        Number(weight.value) > 300
    ) {

        showToast(
            "Please enter a valid weight between 20 and 300 kg."
        );

        valid = false;

    }


    if (
        $$(".activity-option").length > 0 &&
        !activity
    ) {

        showToast(
            "Please select your activity level."
        );

        valid = false;

    }


    return valid;

}


/* =========================================================
   STEP 3 VALIDATION
========================================================= */

function validateStepThree() {

    if (
        $$(".goal-card").length > 0 &&
        !$(".goal-card.selected")
    ) {

        showToast(
            "Please select your fitness goal."
        );

        return false;

    }


    return true;

}


/* =========================================================
   STEP 4 VALIDATION
========================================================= */

function validateStepFour() {

    if (
        $$(".workout-card").length > 0 &&
        !$(".workout-card.selected")
    ) {

        showToast(
            "Please select your workout type."
        );

        return false;

    }


    if (
        $$(".frequency-option").length > 0 &&
        !$(".frequency-option.selected")
    ) {

        showToast(
            "Please select how many days you can train."
        );

        return false;

    }


    return true;

}


/* =========================================================
   STEP 5 VALIDATION
========================================================= */

function validateStepFive() {

    if (
        $$(".diet-option").length > 0 &&
        !$(".diet-option.selected")
    ) {

        showToast(
            "Please select your diet preference."
        );

        return false;

    }


    return true;

}


/* =========================================================
   CURRENT STEP VALIDATION
========================================================= */

function validateCurrentStep() {

    switch (currentStep) {

        case 0:
            return validateStepOne();

        case 1:
            return validateStepTwo();

        case 2:
            return validateStepThree();

        case 3:
            return validateStepFour();

        case 4:
            return validateStepFive();

        default:
            return true;

    }

}


/* =========================================================
   GET SELECTED VALUE
========================================================= */

function selectedValue(selector) {

    const element =
        $(selector);


    if (!element) {

        return "";

    }


    return (

        element.dataset.gender ||

        element.dataset.activity ||

        element.dataset.goal ||

        element.dataset.workout ||

        element.dataset.days ||

        element.dataset.diet ||

        element.dataset.value ||

        element.textContent.trim()

    );

}


/* =========================================================
   COLLECT DATA
========================================================= */

function collectOnboardingData() {

    const frequency =
        selectedValue(
            ".frequency-option.selected"
        );


    return {

        fullName:
            $("#fullName")
                ? $("#fullName").value.trim()
                : "",


        age:
            $("#age")
                ? Number($("#age").value)
                : 0,


        gender:
            selectedValue(
                ".gender-option.selected"
            ),


        height:
            $("#height")
                ? Number($("#height").value)
                : 0,


        weight:
            $("#weight")
                ? Number($("#weight").value)
                : 0,


        activityLevel:
            selectedValue(
                ".activity-option.selected"
            ),


        goal:
            selectedValue(
                ".goal-card.selected"
            ),


        workoutType:
            selectedValue(
                ".workout-card.selected"
            ),


        workoutFrequency:
            Number(frequency) || 0,


        diet:
            selectedValue(
                ".diet-option.selected"
            ),


        allergies:
            $("#allergies")
                ? $("#allergies").value.trim()
                : "",


        updatedAt:
            new Date().toISOString()

    };

}


/* =========================================================
   WAIT FOR FIREBASE AUTH
========================================================= */

function waitForAuth() {

    return new Promise(
        function (resolve, reject) {

            if (!auth) {

                reject(
                    new Error(
                        "Firebase Authentication is not available."
                    )
                );

                return;

            }


            if (auth.currentUser) {

                currentUser =
                    auth.currentUser;

                authReady = true;

                resolve(currentUser);

                return;

            }


            let finished = false;


            const unsubscribe =
                auth.onAuthStateChanged(
                    function (user) {

                        if (finished) {
                            return;
                        }


                        finished = true;

                        authReady = true;

                        currentUser = user;


                        if (unsubscribe) {

                            unsubscribe();

                        }


                        if (user) {

                            resolve(user);

                        } else {

                            reject(
                                new Error(
                                    "No logged-in user found. Please login again."
                                )
                            );

                        }

                    }
                );


            setTimeout(
                function () {

                    if (finished) {
                        return;
                    }


                    finished = true;

                    authReady = true;


                    if (unsubscribe) {

                        unsubscribe();

                    }


                    reject(
                        new Error(
                            "Firebase authentication is taking too long. Please refresh and login again."
                        )
                    );

                },
                10000
            );

        }
    );

}


/* =========================================================
   SAVE TO FIREBASE
========================================================= */

async function saveToFirebase(data) {

    if (!auth) {

        throw new Error(
            "Firebase Authentication is not available."
        );

    }


    if (!database) {

        throw new Error(
            "Firebase Realtime Database is not available."
        );

    }


    const user =
        await waitForAuth();


    if (!user) {

        throw new Error(
            "No logged-in user found. Please login again."
        );

    }


    const uid =
        user.uid;


    console.log(
        "Saving data for UID:",
        uid
    );


    /*
       IMPORTANT:

       Data is stored here:

       users
          └── UID
               ├── onboarding
               ├── onboardingCompleted
               └── updatedAt
    */


    const userRef =
        database.ref(
            "users/" + uid
        );


    const updates = {

        onboarding: data,

        onboardingCompleted: true,

        updatedAt:
            firebase.database.ServerValue.TIMESTAMP

    };


    try {

        await userRef.update(
            updates
        );

    } catch (error) {

        console.error(
            "Firebase database error:",
            error
        );


        if (
            error.code ===
            "PERMISSION_DENIED"
        ) {

            throw new Error(
                "Permission denied. Make sure Realtime Database Rules allow the logged-in user's UID."
            );

        }


        throw error;

    }


    console.log(
        "Onboarding saved successfully."
    );

}


/* =========================================================
   BUTTON LOADING
========================================================= */

function setCreateLoading(loading) {

    if (!nextButton) return;


    const text =
        nextButton.querySelector(
            "#nextText"
        );


    const icon =
        nextButton.querySelector(
            "i"
        );


    if (loading) {

        nextButton.disabled = true;

        nextButton.style.pointerEvents =
            "none";

        nextButton.style.opacity =
            "0.7";


        if (text) {

            text.textContent =
                "Creating...";

        }


        if (icon) {

            icon.className =
                "ri-loader-4-line ri-spin";

        }

    } else {

        nextButton.disabled = false;

        nextButton.style.pointerEvents =
            "auto";

        nextButton.style.opacity =
            "1";


        if (text) {

            text.textContent =
                currentStep === steps.length - 1
                    ? "Create My Plan"
                    : "Continue";

        }


        if (icon) {

            icon.className =
                currentStep === steps.length - 1
                    ? "ri-sparkling-2-line"
                    : "ri-arrow-right-line";

        }

    }

}


/* =========================================================
   SUCCESS SCREEN
========================================================= */

function showSuccessScreen() {

    steps.forEach(
        function (step) {

            step.classList.remove(
                "active"
            );

        }
    );


    if (successScreen) {

        successScreen.classList.add(
            "active"
        );

    }


    if (navigation) {

        navigation.style.display =
            "none";

    }


    if (progressBar) {

        progressBar.style.width =
            "100%";

    }


    if (progressPercent) {

        progressPercent.textContent =
            "100%";

    }


    if (currentStepElement) {

        currentStepElement.textContent =
            "05";

    }


    stepDots.forEach(
        function (dot) {

            dot.classList.add(
                "active"
            );

        }
    );

}


/* =========================================================
   FINISH ONBOARDING
========================================================= */

async function finishOnboarding() {

    if (isSubmitting) {

        return;

    }


    if (!validateCurrentStep()) {

        return;

    }


    isSubmitting = true;

    setCreateLoading(true);


    try {

        /*
           Wait for Firebase login
           BEFORE attempting database write.
        */

        const user =
            await waitForAuth();


        if (!user) {

            throw new Error(
                "You are not logged in. Please login again."
            );

        }


        const data =
            collectOnboardingData();


        console.log(
            "FINAL ONBOARDING DATA:",
            data
        );


        await saveToFirebase(
            data
        );


        showToast(
            "Your personalized profile is ready!",
            "success"
        );


        showSuccessScreen();


        setTimeout(
            function () {

                window.location.href =
                    "./dashboard.html";

            },
            1800
        );


    } catch (error) {

        console.error(
            "ONBOARDING ERROR:",
            error
        );


        isSubmitting = false;

        setCreateLoading(false);


        let message =
            "Unable to create your profile.";


        if (
            error &&
            error.code ===
            "PERMISSION_DENIED"
        ) {

            message =
                "Firebase permission denied. Check your Realtime Database rules.";

        } else if (
            error &&
            error.message
        ) {

            message =
                error.message;

        }


        showToast(
            message
        );

    }

}


/* =========================================================
   NEXT BUTTON
========================================================= */

if (nextButton) {

    nextButton.addEventListener(
        "click",
        async function () {

            if (isSubmitting) {

                return;

            }


            if (!validateCurrentStep()) {

                return;

            }


            const lastStep =
                steps.length - 1;


            if (
                currentStep <
                lastStep
            ) {

                showStep(
                    currentStep + 1
                );

                return;

            }


            await finishOnboarding();

        }
    );

}


/* =========================================================
   BACK BUTTON
========================================================= */

if (backButton) {

    backButton.addEventListener(
        "click",
        function () {

            if (
                currentStep <= 0 ||
                isSubmitting
            ) {

                return;

            }


            showStep(
                currentStep - 1
            );

        }
    );

}


/* =========================================================
   INPUT ERROR CLEAR
========================================================= */

$$(
    "input, textarea"
).forEach(
    function (input) {

        input.addEventListener(
            "input",
            function () {

                input.classList.remove(
                    "input-error"
                );


                const group =
                    input.closest(
                        ".input-group"
                    );


                if (!group) {
                    return;
                }


                const error =
                    group.querySelector(
                        ".error-message"
                    );


                if (error) {

                    error.textContent =
                        "";

                }

            }
        );

    }
);


/* =========================================================
   AUTH STATE LISTENER
========================================================= */

if (auth) {

    auth.onAuthStateChanged(
        function (user) {

            currentUser =
                user;

            authReady = true;


            if (user) {

                console.log(
                    "User logged in:",
                    user.email
                );

                console.log(
                    "User UID:",
                    user.uid
                );

            } else {

                console.warn(
                    "No authenticated user."
                );

            }

        }
    );

}


/* =========================================================
   INITIALIZE
========================================================= */

function initialize() {

    if (!steps.length) {

        console.error(
            "No onboarding steps found."
        );

        return;

    }


    showStep(0);


    console.log(
        "FitAI onboarding initialized."
    );

}


if (
    document.readyState ===
    "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        initialize
    );

} else {

    initialize();

}