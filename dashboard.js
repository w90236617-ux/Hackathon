/* =========================================================
FITAI — COMPLETE DASHBOARD JAVASCRIPT
FIREBASE + AI CHATBOT + AI PHOTO ANALYSIS
========================================================= */


/* =========================================================
GEMINI API KEY
========================================================= */

const GEMINI_API_KEY = "PASTE_YOUR_GEMINI_API_KEY_HERE";

const GEMINI_MODEL = "gemini-2.5-flash";

const GEMINI_URL =
    `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;


/* =========================================================
HELPERS
========================================================= */

const $ = (selector) => document.querySelector(selector);

const $$ = (selector) => document.querySelectorAll(selector);


/* =========================================================
FIREBASE
========================================================= */

let auth = null;
let database = null;

try {

    if (
        typeof firebase !== "undefined" &&
        firebase.apps &&
        firebase.apps.length > 0
    ) {

        auth = firebase.auth();
        database = firebase.database();

        console.log("Firebase connected successfully.");

    } else {

        console.error("Firebase is not initialized.");

    }

} catch (error) {

    console.error(
        "Firebase initialization error:",
        error
    );

}


/* =========================================================
PAGE LOADER
========================================================= */

const pageLoader = $("#pageLoader");

window.addEventListener("load", () => {

    setTimeout(() => {

        if (pageLoader) {
            pageLoader.classList.add("hidden");
        }

    }, 700);

});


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
        () => {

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
DATE
========================================================= */

const currentDate = $("#currentDate");

function updateDate() {

    if (!currentDate) return;

    const now = new Date();

    currentDate.textContent =
        now.toLocaleDateString(
            "en-US",
            {
                weekday: "long",
                month: "short",
                day: "numeric"
            }
        );

}

updateDate();


/* =========================================================
GREETING
========================================================= */

const greetingTitle = $("#greetingTitle");

function updateGreeting() {

    if (!greetingTitle) return;

    const hour =
        new Date().getHours();

    if (hour < 12) {

        greetingTitle.textContent =
            "Good morning";

    } else if (hour < 18) {

        greetingTitle.textContent =
            "Good afternoon";

    } else {

        greetingTitle.textContent =
            "Good evening";

    }

}

updateGreeting();


/* =========================================================
DASHBOARD ELEMENTS
========================================================= */

const sidebarName = $("#sidebarName");
const sidebarInitial = $("#sidebarInitial");

const profileName = $("#profileName");
const profileInitial = $("#profileInitial");

const weightValue = $("#weightValue");
const weightGoal = $("#weightGoal");
const weightChange = $("#weightChange");

const bmiValue = $("#bmiValue");
const bmiProgress = $("#bmiProgress");

const caloriesValue = $("#caloriesValue");
const caloriesConsumed = $("#caloriesConsumed");

const streakValue = $("#streakValue");
const heroStreak = $("#heroStreak");

const fitnessScore = $("#fitnessScore");
const heroFitnessScore = $("#heroFitnessScore");
const scoreProgress = $("#scoreProgress");

const proteinValue = $("#proteinValue");
const carbsValue = $("#carbsValue");
const fatsValue = $("#fatsValue");

const proteinBar = $("#proteinBar");
const carbsBar = $("#carbsBar");
const fatsBar = $("#fatsBar");

const calorieRemaining = $("#calorieRemaining");


/* =========================================================
FORMAT TEXT
========================================================= */

function formatText(value) {

    if (
        value === null ||
        value === undefined ||
        value === ""
    ) {

        return "--";

    }

    return String(value)
        .replace(/[-_]/g, " ")
        .replace(/\b\w/g, letter =>
            letter.toUpperCase()
        );

}


/* =========================================================
SAFE NUMBER
========================================================= */

function numberValue(
    value,
    fallback = 0
) {

    const number =
        Number(value);

    return Number.isFinite(number)
        ? number
        : fallback;

}


/* =========================================================
AVATAR
========================================================= */

function setUserName(name) {

    const safeName =
        name || "FitAI User";

    const initial =
        safeName
            .charAt(0)
            .toUpperCase();

    if (sidebarName) {
        sidebarName.textContent =
            safeName;
    }

    if (profileName) {
        profileName.textContent =
            safeName;
    }

    if (sidebarInitial) {
        sidebarInitial.textContent =
            initial;
    }

    if (profileInitial) {
        profileInitial.textContent =
            initial;
    }

}


/* =========================================================
BMI
========================================================= */

function calculateBMI(
    weight,
    height
) {

    weight =
        numberValue(weight);

    height =
        numberValue(height);

    if (
        weight <= 0 ||
        height <= 0
    ) {

        return 0;

    }

    const heightMeters =
        height / 100;

    return weight /
        (
            heightMeters *
            heightMeters
        );

}


function updateBMI(
    weight,
    height
) {

    const bmi =
        calculateBMI(
            weight,
            height
        );

    if (bmiValue) {

        bmiValue.textContent =
            bmi > 0
                ? bmi.toFixed(1)
                : "--";

    }

    if (bmiProgress) {

        let percentage =
            ((bmi - 15) / 25) * 100;

        percentage =
            Math.max(
                0,
                Math.min(
                    100,
                    percentage
                )
            );

        bmiProgress.style.width =
            percentage + "%";

    }

}


/* =========================================================
FITNESS SCORE
========================================================= */

function updateFitnessScore(score) {

    score =
        Math.max(
            0,
            Math.min(
                100,
                numberValue(score)
            )
        );

    if (fitnessScore) {

        fitnessScore.textContent =
            Math.round(score);

    }

    if (heroFitnessScore) {

        heroFitnessScore.textContent =
            Math.round(score);

    }

    if (scoreProgress) {

        const circumference =
            2 * Math.PI * 48;

        const offset =
            circumference -
            (score / 100) *
            circumference;

        scoreProgress.style.strokeDasharray =
            circumference;

        scoreProgress.style.strokeDashoffset =
            offset;

    }

}


/* =========================================================
NUTRITION
========================================================= */

function updateNutrition(data) {

    const nutrition =
        data || {};

    const calories =
        numberValue(
            nutrition.calories ||
            nutrition.dailyCalories ||
            nutrition.calorieTarget
        );

    const consumed =
        numberValue(
            nutrition.consumedCalories ||
            nutrition.caloriesConsumed
        );

    const protein =
        numberValue(
            nutrition.protein
        );

    const carbs =
        numberValue(
            nutrition.carbs
        );

    const fats =
        numberValue(
            nutrition.fats
        );


    if (caloriesValue) {

        caloriesValue.textContent =
            calories > 0
                ? calories.toLocaleString()
                : "--";

    }


    if (caloriesConsumed) {

        caloriesConsumed.textContent =
            consumed.toLocaleString() +
            " kcal";

    }


    if (calorieRemaining) {

        const remaining =
            Math.max(
                calories - consumed,
                0
            );

        calorieRemaining.textContent =
            calories > 0
                ? remaining.toLocaleString()
                : "--";

    }


    if (proteinValue) {

        proteinValue.textContent =
            protein + "g";

    }


    if (carbsValue) {

        carbsValue.textContent =
            carbs + "g";

    }


    if (fatsValue) {

        fatsValue.textContent =
            fats + "g";

    }


    if (proteinBar) {

        proteinBar.style.width =
            Math.min(
                protein,
                100
            ) + "%";

    }


    if (carbsBar) {

        carbsBar.style.width =
            Math.min(
                carbs,
                100
            ) + "%";

    }


    if (fatsBar) {

        fatsBar.style.width =
            Math.min(
                fats,
                100
            ) + "%";

    }

}


/* =========================================================
WORKOUT
========================================================= */

function updateWorkout(data) {

    const workout =
        data || {};

    const title =
        workout.title ||
        workout.name ||
        "Full Body Strength";

    const description =
        workout.description ||
        "A balanced session designed around your current fitness goal.";

    const duration =
        numberValue(
            workout.duration,
            35
        );

    const calories =
        numberValue(
            workout.calories,
            280
        );

    const progress =
        Math.max(
            0,
            Math.min(
                100,
                numberValue(
                    workout.progress
                )
            )
        );


    const workoutTitle =
        $("#workoutTitle");

    const workoutDescription =
        $("#workoutDescription");

    const workoutDuration =
        $("#workoutDuration");

    const workoutCalories =
        $("#workoutCalories");

    const workoutProgressText =
        $("#workoutProgressText");

    const workoutProgressBar =
        $("#workoutProgressBar");


    if (workoutTitle) {

        workoutTitle.textContent =
            title;

    }


    if (workoutDescription) {

        workoutDescription.textContent =
            description;

    }


    if (workoutDuration) {

        workoutDuration.textContent =
            duration;

    }


    if (workoutCalories) {

        workoutCalories.textContent =
            calories;

    }


    if (workoutProgressText) {

        workoutProgressText.textContent =
            progress + "%";

    }


    if (workoutProgressBar) {

        workoutProgressBar.style.width =
            progress + "%";

    }

}


/* =========================================================
LOAD DASHBOARD
========================================================= */

async function loadDashboard(user) {

    if (!database) {

        console.error(
            "Realtime Database is not available."
        );

        return;

    }


    try {

        const snapshot =
            await database
                .ref("users/" + user.uid)
                .once("value");


        const data =
            snapshot.val() || {};


        console.log(
            "User dashboard data:",
            data
        );


        const onboarding =
            data.onboarding || {};


        const name =
            onboarding.fullName ||
            user.displayName ||
            "FitAI User";

        setUserName(name);


        const weight =
            numberValue(
                onboarding.weight
            );

        const height =
            numberValue(
                onboarding.height
            );

        const goalWeight =
            numberValue(
                onboarding.targetWeight ||
                onboarding.goalWeight
            );


        if (weightValue) {

            weightValue.textContent =
                weight > 0
                    ? weight
                    : "--";

        }


        if (weightGoal) {

            weightGoal.textContent =
                goalWeight > 0
                    ? goalWeight + " kg"
                    : "--";

        }


        updateBMI(
            weight,
            height
        );


        const streak =
            numberValue(
                data.streak ||
                data.currentStreak
            );


        if (streakValue) {

            streakValue.textContent =
                streak;

        }


        if (heroStreak) {

            heroStreak.textContent =
                streak;

        }


        const score =
            numberValue(
                data.fitnessScore ||
                data.score
            );


        updateFitnessScore(score);


        updateNutrition(
            data.nutrition
        );


        updateWorkout(
            data.workout
        );


        if (weightChange) {

            const change =
                numberValue(
                    data.weightChange
                );

            weightChange.textContent =
                change !== 0
                    ? Math.abs(change) + " kg"
                    : "--";

        }


    } catch (error) {

        console.error(
            "Dashboard loading error:",
            error
        );

    }

}


/* =========================================================
AUTHENTICATION
========================================================= */

function startAuthentication() {

    if (!auth) {

        console.error(
            "Firebase Authentication unavailable."
        );

        return;

    }


    auth.onAuthStateChanged(
        async (user) => {

            if (!user) {

                console.warn(
                    "No logged-in user."
                );

                window.location.replace(
                    "./login.html"
                );

                return;

            }


            console.log(
                "Logged-in user:",
                user.email
            );


            console.log(
                "UID:",
                user.uid
            );


            await loadDashboard(
                user
            );

        }
    );

}


/* =========================================================
LOGOUT
========================================================= */

const logoutBtn =
    $("#logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener(
        "click",
        async () => {

            if (!auth) {

                window.location.replace(
                    "./login.html"
                );

                return;

            }


            logoutBtn.disabled =
                true;


            try {

                await auth.signOut();

                window.location.replace(
                    "./login.html"
                );

            } catch (error) {

                console.error(
                    "Logout error:",
                    error
                );

                logoutBtn.disabled =
                    false;

                showToast(
                    "Logout failed. Please try again.",
                    "error"
                );

            }

        }
    );

}


/* =========================================================
TOAST
========================================================= */

function showToast(
    message,
    type = "success"
) {

    if (
        typeof Toastify ===
        "undefined"
    ) {

        alert(message);

        return;

    }


    Toastify({

        text: message,

        duration: 3000,

        gravity: "top",

        position: "right",

        close: true,

        style: {

            background:
                type === "error"
                    ? "linear-gradient(135deg,#ff5c77,#d93655)"
                    : "linear-gradient(135deg,#6c5ce7,#22d3a6)"

        }

    }).showToast();

}


/* =========================================================
MOBILE SIDEBAR
========================================================= */

const mobileMenuBtn =
    $("#mobileMenuBtn");

const sidebar =
    $("#sidebar");

const mobileOverlay =
    $("#mobileOverlay");


function openSidebar() {

    if (sidebar) {

        sidebar.classList.add(
            "open"
        );

    }

    if (mobileOverlay) {

        mobileOverlay.classList.add(
            "active"
        );

    }

}


function closeSidebar() {

    if (sidebar) {

        sidebar.classList.remove(
            "open"
        );

    }

    if (mobileOverlay) {

        mobileOverlay.classList.remove(
            "active"
        );

    }

}


if (mobileMenuBtn) {

    mobileMenuBtn.addEventListener(
        "click",
        openSidebar
    );

}


if (mobileOverlay) {

    mobileOverlay.addEventListener(
        "click",
        closeSidebar
    );

}


/* =========================================================
NAVIGATION
========================================================= */

const navItems =
    $$(".nav-item");

navItems.forEach(
    item => {

        item.addEventListener(
            "click",
            () => {

                navItems.forEach(
                    nav =>
                        nav.classList.remove(
                            "active"
                        )
                );


                item.classList.add(
                    "active"
                );


                closeSidebar();

            }
        );

    }
);


/* =========================================================
HABITS
========================================================= */

const habitCheckboxes =
    $$(".habit-checkbox");

const habitCount =
    $("#habitCount");


function updateHabitCount() {

    if (!habitCount) return;

    const total =
        habitCheckboxes.length;

    let completed = 0;


    habitCheckboxes.forEach(
        checkbox => {

            if (checkbox.checked) {
                completed++;
            }

        }
    );


    habitCount.textContent =
        completed +
        " / " +
        total;

}


habitCheckboxes.forEach(
    checkbox => {

        checkbox.addEventListener(
            "change",
            () => {

                const item =
                    checkbox.closest(
                        ".habit-item"
                    );


                if (item) {

                    item.classList.toggle(
                        "completed",
                        checkbox.checked
                    );

                }


                updateHabitCount();

            }
        );

    }
);


updateHabitCount();


/* =========================================================
START WORKOUT
========================================================= */

const startWorkoutBtn =
    $("#startWorkoutBtn");

const playWorkout =
    $("#playWorkout");


function startWorkout() {

    showToast(
        "Workout started! Let's get moving."
    );


    const workoutProgressBar =
        $("#workoutProgressBar");

    const workoutProgressText =
        $("#workoutProgressText");


    if (workoutProgressBar) {

        workoutProgressBar.style.width =
            "10%";

    }


    if (workoutProgressText) {

        workoutProgressText.textContent =
            "10%";

    }

}


if (startWorkoutBtn) {

    startWorkoutBtn.addEventListener(
        "click",
        startWorkout
    );

}


if (playWorkout) {

    playWorkout.addEventListener(
        "click",
        startWorkout
    );

}


/* =========================================================
AI CHATBOT UI
========================================================= */

let chatMessages = [];

let chatModal = null;

let chatMessagesContainer = null;

let chatInput = null;

let chatSendButton = null;


/* =========================================================
CREATE CHATBOT
========================================================= */

function createChatbot() {

    if (
        document.getElementById(
            "fitAIChatModal"
        )
    ) {

        return;

    }


    chatModal =
        document.createElement("div");

    chatModal.id =
        "fitAIChatModal";


    chatModal.innerHTML = `

        <div class="fitai-chat-backdrop"></div>

        <div class="fitai-chat-window">

            <div class="fitai-chat-header">

                <div>

                    <strong>
                        <i class="ri-robot-2-line"></i>
                        FitAI Coach
                    </strong>

                    <span>
                        AI Fitness Assistant
                    </span>

                </div>

                <button
                    id="closeFitAIChat"
                    type="button"
                >
                    <i class="ri-close-line"></i>
                </button>

            </div>


            <div
                id="fitAIChatMessages"
                class="fitai-chat-messages"
            >

                <div class="fitai-ai-message">
                    <div class="fitai-message-avatar">
                        <i class="ri-robot-2-line"></i>
                    </div>

                    <div class="fitai-message-content">
                        Hey! 👋 I'm your FitAI Coach.
                        Ask me about workouts, nutrition,
                        recovery, or your fitness goals.
                    </div>
                </div>

            </div>


            <div class="fitai-chat-suggestions">

                <button
                    type="button"
                    data-question="Give me a beginner workout for today."
                >
                    🏋️ Today's workout
                </button>

                <button
                    type="button"
                    data-question="Give me a healthy high-protein meal idea."
                >
                    🥗 Meal idea
                </button>

                <button
                    type="button"
                    data-question="How can I improve my fitness score?"
                >
                    📈 Improve score
                </button>

            </div>


            <div class="fitai-chat-input-area">

                <input
                    id="fitAIChatInput"
                    type="text"
                    placeholder="Ask your AI coach..."
                    autocomplete="off"
                >

                <button
                    id="fitAIChatSend"
                    type="button"
                >
                    <i class="ri-send-plane-fill"></i>
                </button>

            </div>

        </div>
    `;


    document.body.appendChild(
        chatModal
    );


    chatMessagesContainer =
        $("#fitAIChatMessages");

    chatInput =
        $("#fitAIChatInput");

    chatSendButton =
        $("#fitAIChatSend");


    const closeButton =
        $("#closeFitAIChat");

    const backdrop =
        chatModal.querySelector(
            ".fitai-chat-backdrop"
        );


    closeButton.addEventListener(
        "click",
        closeChatbot
    );


    backdrop.addEventListener(
        "click",
        closeChatbot
    );


    chatSendButton.addEventListener(
        "click",
        sendChatMessage
    );


    chatInput.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Enter"
            ) {

                event.preventDefault();

                sendChatMessage();

            }

        }
    );


    chatModal
        .querySelectorAll(
            ".fitai-chat-suggestions button"
        )
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    chatInput.value =
                        button.dataset.question;

                    sendChatMessage();

                }
            );

        });

}


/* =========================================================
OPEN CHAT
========================================================= */

function openAICoach() {

    createChatbot();

    chatModal.classList.add(
        "active"
    );

    setTimeout(() => {

        if (chatInput) {
            chatInput.focus();
        }

    }, 100);

}


/* =========================================================
CLOSE CHAT
========================================================= */

function closeChatbot() {

    if (chatModal) {

        chatModal.classList.remove(
            "active"
        );

    }

}


/* =========================================================
ADD CHAT MESSAGE
========================================================= */

function addChatMessage(
    message,
    type = "ai"
) {

    if (!chatMessagesContainer) {
        return;
    }


    const messageElement =
        document.createElement("div");


    if (type === "user") {

        messageElement.className =
            "fitai-user-message";

        messageElement.innerHTML = `

            <div class="fitai-message-content">
                ${escapeHTML(message)}
            </div>

        `;

    } else {

        messageElement.className =
            "fitai-ai-message";

        messageElement.innerHTML = `

            <div class="fitai-message-avatar">
                <i class="ri-robot-2-line"></i>
            </div>

            <div class="fitai-message-content">
                ${formatAIResponse(message)}
            </div>

        `;

    }


    chatMessagesContainer.appendChild(
        messageElement
    );


    chatMessagesContainer.scrollTop =
        chatMessagesContainer.scrollHeight;

}


/* =========================================================
ESCAPE HTML
========================================================= */

function escapeHTML(value) {

    const div =
        document.createElement("div");

    div.textContent =
        value;

    return div.innerHTML;

}


/* =========================================================
FORMAT AI RESPONSE
========================================================= */

function formatAIResponse(text) {

    let safe =
        escapeHTML(text);


    safe =
        safe.replace(
            /\*\*(.*?)\*\*/g,
            "<strong>$1</strong>"
        );


    safe =
        safe.replace(
            /\n/g,
            "<br>"
        );


    return safe;

}


/* =========================================================
GEMINI TEXT REQUEST
========================================================= */

async function askGemini(
    userMessage
) {

    if (
        !GEMINI_API_KEY ||
        GEMINI_API_KEY ===
        "PASTE_YOUR_GEMINI_API_KEY_HERE"
    ) {

        throw new Error(
            "Gemini API key is missing."
        );

    }


    const user =
        auth &&
        auth.currentUser;


    let profileContext = "";


    if (
        database &&
        user
    ) {

        try {

            const snapshot =
                await database
                    .ref(
                        "users/" +
                        user.uid
                    )
                    .once("value");


            const data =
                snapshot.val() || {};

            const onboarding =
                data.onboarding || {};


            profileContext = `

User fitness information:

Name:
${onboarding.fullName || "Unknown"}

Age:
${onboarding.age || "Unknown"}

Gender:
${onboarding.gender || "Not provided"}

Height:
${onboarding.height || "Unknown"} cm

Weight:
${onboarding.weight || "Unknown"} kg

Target weight:
${onboarding.targetWeight || onboarding.goalWeight || "Unknown"} kg

Fitness goal:
${onboarding.goal || data.goal || "General fitness"}

Current fitness score:
${data.fitnessScore || data.score || "Unknown"}

Current streak:
${data.streak || data.currentStreak || 0}

`;

        } catch (error) {

            console.warn(
                "Could not load profile context.",
                error
            );

        }

    }


    const prompt = `

You are FitAI Coach, an AI fitness assistant inside a fitness dashboard.

${profileContext}

User question:
${userMessage}

Give a helpful, concise and practical answer.

Rules:
- Be encouraging.
- Give actionable fitness advice.
- Do not diagnose diseases.
- Do not claim to calculate body fat or medical conditions from appearance.
- If a question involves injury, severe pain, or a medical condition, recommend consulting a qualified healthcare professional.
- Prefer simple beginner-friendly explanations.
- Use short sections and bullet points when useful.

`;


    const response =
        await fetch(
            GEMINI_URL,
            {

                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body: JSON.stringify({

                    contents: [

                        {
                            parts: [

                                {
                                    text:
                                        prompt
                                }

                            ]

                        }

                    ],

                    generationConfig: {

                        temperature: 0.7,

                        maxOutputTokens:
                            700

                    }

                })

            }
        );


    const result =
        await response.json();


    if (!response.ok) {

        console.error(
            "Gemini API error:",
            result
        );

        throw new Error(
            result?.error?.message ||
            "Gemini request failed."
        );

    }


    const answer =
        result
            ?.candidates?.[0]
            ?.content?.parts
            ?.map(part => part.text || "")
            .join("")
            .trim();


    if (!answer) {

        throw new Error(
            "AI returned an empty response."
        );

    }


    return answer;

}


/* =========================================================
SEND CHAT MESSAGE
========================================================= */

async function sendChatMessage() {

    if (!chatInput) {
        return;
    }


    const message =
        chatInput.value.trim();


    if (!message) {
        return;
    }


    addChatMessage(
        message,
        "user"
    );


    chatMessages.push({

        role: "user",

        text: message

    });


    chatInput.value = "";


    chatInput.disabled =
        true;

    chatSendButton.disabled =
        true;


    const loading =
        document.createElement("div");

    loading.className =
        "fitai-ai-message";

    loading.id =
        "fitAIThinking";

    loading.innerHTML = `

        <div class="fitai-message-avatar">
            <i class="ri-robot-2-line"></i>
        </div>

        <div class="fitai-message-content">
            <span class="fitai-typing">
                <span></span>
                <span></span>
                <span></span>
            </span>
        </div>

    `;


    chatMessagesContainer.appendChild(
        loading
    );


    chatMessagesContainer.scrollTop =
        chatMessagesContainer.scrollHeight;


    try {

        const answer =
            await askGemini(
                message
            );


        const thinking =
            $("#fitAIThinking");

        if (thinking) {
            thinking.remove();
        }


        addChatMessage(
            answer,
            "ai"
        );


        chatMessages.push({

            role: "assistant",

            text: answer

        });


        await saveChatMessage(
            message,
            answer
        );


    } catch (error) {

        console.error(
            "AI chatbot error:",
            error
        );


        const thinking =
            $("#fitAIThinking");

        if (thinking) {
            thinking.remove();
        }


        addChatMessage(

            "Sorry, I couldn't connect to the AI right now. Check your Gemini API key and internet connection.",

            "ai"

        );


        showToast(
            error.message ||
            "AI request failed.",
            "error"
        );

    }


    chatInput.disabled =
        false;

    chatSendButton.disabled =
        false;

    chatInput.focus();

}


/* =========================================================
SAVE CHAT TO FIREBASE
========================================================= */

async function saveChatMessage(
    userMessage,
    aiResponse
) {

    if (
        !database ||
        !auth ||
        !auth.currentUser
    ) {

        return;

    }


    try {

        const uid =
            auth.currentUser.uid;


        await database
            .ref(
                "users/" +
                uid +
                "/aiChats"
            )
            .push({

                userMessage:
                    userMessage,

                aiResponse:
                    aiResponse,

                timestamp:
                    firebase.database.ServerValue.TIMESTAMP

            });

    } catch (error) {

        console.warn(
            "Chat history could not be saved:",
            error
        );

    }

}


/* =========================================================
AI PHOTO ANALYSIS
========================================================= */

function createPhotoAnalysisUI() {

    if (
        document.getElementById(
            "fitAIPhotoModal"
        )
    ) {

        return;

    }


    const modal =
        document.createElement("div");

    modal.id =
        "fitAIPhotoModal";


    modal.innerHTML = `

        <div class="fitai-photo-backdrop"></div>

        <div class="fitai-photo-window">

            <div class="fitai-photo-header">

                <div>

                    <strong>
                        <i class="ri-scan-2-line"></i>
                        AI Fitness Analysis
                    </strong>

                    <span>
                        Upload a fitness photo for AI-powered feedback
                    </span>

                </div>

                <button
                    id="closeFitAIPhoto"
                    type="button"
                >
                    <i class="ri-close-line"></i>
                </button>

            </div>


            <div class="fitai-photo-body">

                <label
                    for="fitAIPhotoInput"
                    class="fitai-upload-box"
                    id="fitAIUploadBox"
                >

                    <i class="ri-camera-3-line"></i>

                    <strong>
                        Upload Fitness Photo
                    </strong>

                    <span>
                        JPG, PNG or WEBP
                    </span>

                    <input
                        id="fitAIPhotoInput"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        hidden
                    >

                </label>


                <div
                    id="fitAIPhotoPreview"
                    class="fitai-photo-preview"
                ></div>


                <button
                    id="fitAIAnalyzeBtn"
                    type="button"
                    class="fitai-analyze-button"
                    disabled
                >
                    <i class="ri-sparkling-2-fill"></i>
                    Analyze With AI
                </button>


                <div
                    id="fitAIAnalysisResult"
                    class="fitai-analysis-result"
                ></div>

            </div>

        </div>

    `;


    document.body.appendChild(
        modal
    );


    const closeButton =
        $("#closeFitAIPhoto");

    const backdrop =
        modal.querySelector(
            ".fitai-photo-backdrop"
        );

    const input =
        $("#fitAIPhotoInput");

    const preview =
        $("#fitAIPhotoPreview");

    const analyzeButton =
        $("#fitAIAnalyzeBtn");

    const result =
        $("#fitAIAnalysisResult");


    let selectedFile =
        null;


    closeButton.addEventListener(
        "click",
        () => {

            modal.classList.remove(
                "active"
            );

        }
    );


    backdrop.addEventListener(
        "click",
        () => {

            modal.classList.remove(
                "active"
            );

        }
    );


    input.addEventListener(
        "change",
        event => {

            const file =
                event.target.files?.[0];


            if (!file) {
                return;
            }


            if (
                ![
                    "image/jpeg",
                    "image/png",
                    "image/webp"
                ].includes(
                    file.type
                )
            ) {

                showToast(
                    "Please select a JPG, PNG or WEBP image.",
                    "error"
                );

                return;

            }


            if (
                file.size >
                10 * 1024 * 1024
            ) {

                showToast(
                    "Image must be smaller than 10MB.",
                    "error"
                );

                return;

            }


            selectedFile =
                file;


            const reader =
                new FileReader();


            reader.onload =
                event => {

                    preview.innerHTML = `

                        <img
                            src="${event.target.result}"
                            alt="Selected fitness photo"
                        >

                    `;

                };


            reader.readAsDataURL(
                file
            );


            analyzeButton.disabled =
                false;


            result.innerHTML = "";

        }
    );


    analyzeButton.addEventListener(
        "click",
        async () => {

            if (!selectedFile) {
                return;
            }


            analyzeButton.disabled =
                true;


            analyzeButton.innerHTML = `

                <i class="ri-loader-4-line ri-spin"></i>
                AI is analyzing...

            `;


            result.innerHTML = `

                <div class="fitai-analysis-loading">

                    <i class="ri-sparkling-2-fill"></i>

                    <span>
                        Analyzing your image...
                    </span>

                </div>

            `;


            try {

                const analysis =
                    await analyzeFitnessPhoto(
                        selectedFile
                    );


                result.innerHTML = `

                    <div class="fitai-analysis-content">

                        <div class="fitai-analysis-title">

                            <i class="ri-sparkling-2-fill"></i>

                            AI Analysis

                        </div>

                        <div>
                            ${formatAIResponse(analysis)}
                        </div>

                    </div>

                `;


                await savePhotoAnalysis(
                    analysis
                );


                showToast(
                    "AI fitness analysis completed!"
                );


            } catch (error) {

                console.error(
                    "Photo analysis error:",
                    error
                );


                result.innerHTML = `

                    <div class="fitai-analysis-error">

                        <i class="ri-error-warning-line"></i>

                        ${escapeHTML(
                            error.message ||
                            "Photo analysis failed."
                        )}

                    </div>

                `;


                showToast(
                    "Photo analysis failed.",
                    "error"
                );

            }


            analyzeButton.disabled =
                false;


            analyzeButton.innerHTML = `

                <i class="ri-sparkling-2-fill"></i>
                Analyze With AI

            `;

        }
    );

}


/* =========================================================
OPEN PHOTO ANALYSIS
========================================================= */

function openBodyAnalysis() {

    createPhotoAnalysisUI();


    const modal =
        $("#fitAIPhotoModal");


    if (modal) {

        modal.classList.add(
            "active"
        );

    }

}


/* =========================================================
CONVERT IMAGE TO BASE64
========================================================= */

function fileToBase64(file) {

    return new Promise(
        (
            resolve,
            reject
        ) => {

            const reader =
                new FileReader();


            reader.onload =
                () => {

                    const result =
                        reader.result;


                    const base64 =
                        result.split(",")[1];


                    resolve(base64);

                };


            reader.onerror =
                reject;


            reader.readAsDataURL(
                file
            );

        }
    );

}


/* =========================================================
ANALYZE FITNESS PHOTO WITH GEMINI
========================================================= */

async function analyzeFitnessPhoto(
    file
) {

    if (
        !GEMINI_API_KEY ||
        GEMINI_API_KEY ===
        "PASTE_YOUR_GEMINI_API_KEY_HERE"
    ) {

        throw new Error(
            "Gemini API key is missing."
        );

    }


    const base64Image =
        await fileToBase64(
            file
        );


    const prompt = `

You are FitAI, a fitness coaching AI.

Analyze the provided fitness image ONLY for visible, non-medical fitness information.

Do NOT identify the person's identity.

Do NOT estimate sensitive personal attributes.

Do NOT diagnose medical conditions.

Do NOT claim exact body-fat percentage.

Do NOT make medical conclusions.

Focus on:

1. Visible exercise/form observations if an exercise is being performed.
2. General posture/alignment observations that are clearly visible.
3. Safe fitness improvements.
4. General workout recommendations.
5. Mobility or technique suggestions when appropriate.
6. Positive feedback.
7. Safety warnings if the visible exercise technique looks potentially unsafe.

If the image does not contain enough information for a reliable observation, clearly say so.

Return the answer using this structure:

## Overall Observation

## Form & Posture

## What Looks Good

## What To Improve

## Recommended Exercises

## Safety Tip

Keep the response practical and concise.

`;


    const response =
        await fetch(
            GEMINI_URL,
            {

                method: "POST",

                headers: {

                    "Content-Type":
                        "application/json"

                },

                body: JSON.stringify({

                    contents: [

                        {

                            parts: [

                                {
                                    text:
                                        prompt
                                },

                                {

                                    inline_data: {

                                        mime_type:
                                            file.type,

                                        data:
                                            base64Image

                                    }

                                }

                            ]

                        }

                    ],

                    generationConfig: {

                        temperature:
                            0.4,

                        maxOutputTokens:
                            1000

                    }

                })

            }
        );


    const result =
        await response.json();


    if (!response.ok) {

        console.error(
            "Gemini image error:",
            result
        );

        throw new Error(
            result?.error?.message ||
            "Gemini image analysis failed."
        );

    }


    const answer =
        result
            ?.candidates?.[0]
            ?.content?.parts
            ?.map(
                part =>
                    part.text || ""
            )
            .join("")
            .trim();


    if (!answer) {

        throw new Error(
            "AI could not analyze this image."
        );

    }


    return answer;

}


/* =========================================================
SAVE PHOTO ANALYSIS
========================================================= */

async function savePhotoAnalysis(
    analysis
) {

    if (
        !database ||
        !auth ||
        !auth.currentUser
    ) {

        return;

    }


    try {

        const uid =
            auth.currentUser.uid;


        await database
            .ref(
                "users/" +
                uid +
                "/bodyAnalysis"
            )
            .push({

                analysis:
                    analysis,

                timestamp:
                    firebase.database.ServerValue.TIMESTAMP

            });

    } catch (error) {

        console.warn(
            "Photo analysis could not be saved:",
            error
        );

    }

}


/* =========================================================
AI COACH BUTTONS
========================================================= */

const askCoachBtn =
    $("#askCoachBtn");

const openChatBtn =
    $("#openChatBtn");


if (askCoachBtn) {

    askCoachBtn.addEventListener(
        "click",
        openAICoach
    );

}


if (openChatBtn) {

    openChatBtn.addEventListener(
        "click",
        openAICoach
    );

}


/* =========================================================
BODY ANALYSIS BUTTON
========================================================= */

const bodyAnalysisBtn =
    $("#bodyAnalysisBtn");


if (bodyAnalysisBtn) {

    bodyAnalysisBtn.addEventListener(
        "click",
        openBodyAnalysis
    );

}


/* =========================================================
SEARCH
========================================================= */

const searchBtn =
    $("#searchBtn");

if (searchBtn) {

    searchBtn.addEventListener(
        "click",
        () => {

            showToast(
                "Search feature coming next!"
            );

        }
    );

}


/* =========================================================
NOTIFICATIONS
========================================================= */

const notificationBtn =
    $("#notificationBtn");

if (notificationBtn) {

    notificationBtn.addEventListener(
        "click",
        () => {

            showToast(
                "You're all caught up!"
            );

        }
    );

}


/* =========================================================
PROFILE
========================================================= */

const profileBtn =
    $("#profileBtn");

if (profileBtn) {

    profileBtn.addEventListener(
        "click",
        () => {

            showToast(
                "Profile settings coming next!"
            );

        }
    );

}


/* =========================================================
MEAL PLAN
========================================================= */

const viewMealPlan =
    $("#viewMealPlan");

if (viewMealPlan) {

    viewMealPlan.addEventListener(
        "click",
        () => {

            openAICoach();

            setTimeout(() => {

                if (chatInput) {

                    chatInput.value =
                        "Create a personalized healthy meal plan for me.";

                    sendChatMessage();

                }

            }, 300);

        }
    );

}


/* =========================================================
PROGRESS DETAILS
========================================================= */

const fullProgressBtn =
    $("#fullProgressBtn");

if (fullProgressBtn) {

    fullProgressBtn.addEventListener(
        "click",
        () => {

            openAICoach();

            setTimeout(() => {

                if (chatInput) {

                    chatInput.value =
                        "Analyze my current fitness progress and tell me what I should improve.";

                    sendChatMessage();

                }

            }, 300);

        }
    );

}


/* =========================================================
INITIALIZE
========================================================= */

function initializeDashboard() {

    console.log(
        "FitAI Dashboard initialized."
    );


    updateDate();

    updateGreeting();

    createChatbot();

    createPhotoAnalysisUI();

    startAuthentication();

}


/* =========================================================
DOM READY
========================================================= */

if (
    document.readyState ===
    "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        initializeDashboard
    );

} else {

    initializeDashboard();

}