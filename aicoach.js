/* =========================================================
   FITAI — AI COACH JAVASCRIPT
   CHATBOT + BODY ANALYSIS + FITNESS ANALYTICS
========================================================= */


/* =========================================================
   AI CONFIGURATION
========================================================= */

/*
   Agar tumhare paas backend API hai to yahan URL do.

   Example:
   const AI_API_URL = "http://localhost:3000/api/chat";

   Filhal empty rakha hai.
   Is case mein local AI response system chalega.
*/

const AI_API_URL = "";


/* =========================================================
   GLOBAL VARIABLES
========================================================= */

let selectedBodyImage = null;


/* =========================================================
   HELPERS
========================================================= */

function aiSelect(selector) {

    return document.querySelector(selector);

}


function aiSelectAll(selector) {

    return document.querySelectorAll(selector);

}


function aiShowToast(message, type = "success") {

    if (typeof Toastify !== "undefined") {

        Toastify({

            text: message,

            duration: 3000,

            gravity: "top",

            position: "right",

            close: true

        }).showToast();

        return;
    }


    if (
        typeof showToast === "function"
    ) {

        showToast(message, type);

        return;
    }


    alert(message);

}


/* =========================================================
   CHAT ELEMENTS
========================================================= */

const chatModal =
    aiSelect("#chatModal");


const chatMessages =
    aiSelect("#chatMessages");


const chatInput =
    aiSelect("#chatInput");


const sendChatBtn =
    aiSelect("#sendChatBtn");


const closeChatBtn =
    aiSelect("#closeChatBtn");


/* =========================================================
   OPEN CHAT
========================================================= */

function openChatModal() {

    if (!chatModal) {

        console.error(
            "FitAI: #chatModal not found."
        );

        aiShowToast(
            "AI Coach chat is not connected.",
            "error"
        );

        return;
    }


    chatModal.classList.add("active");

    document.body.classList.add(
        "chat-open"
    );


    if (
        chatMessages &&
        chatMessages.children.length === 0
    ) {

        addBotMessage(
            "Hey! 👋 I'm your FitAI Coach. Ask me about workouts, nutrition, muscle building, weight goals, recovery, BMI, or your fitness plan."
        );

    }


    if (chatInput) {

        setTimeout(
            () => {

                chatInput.focus();

            },
            250
        );

    }

}


/* =========================================================
   CLOSE CHAT
========================================================= */

function closeChatModal() {

    if (chatModal) {

        chatModal.classList.remove(
            "active"
        );

    }


    document.body.classList.remove(
        "chat-open"
    );

}


/* =========================================================
   ADD USER MESSAGE
========================================================= */

function addUserMessage(message) {

    if (!chatMessages) return;


    const messageElement =
        document.createElement("div");


    messageElement.className =
        "chat-message user-message";


    messageElement.textContent =
        message;


    chatMessages.appendChild(
        messageElement
    );


    scrollChatToBottom();

}


/* =========================================================
   ADD BOT MESSAGE
========================================================= */

function addBotMessage(message) {

    if (!chatMessages) return;


    const messageElement =
        document.createElement("div");


    messageElement.className =
        "chat-message bot-message";


    messageElement.textContent =
        message;


    chatMessages.appendChild(
        messageElement
    );


    scrollChatToBottom();

}


/* =========================================================
   TYPING INDICATOR
========================================================= */

function addTypingMessage() {

    if (!chatMessages) return null;


    const typing =
        document.createElement("div");


    typing.className =
        "chat-message bot-message ai-typing";


    typing.innerHTML = `
        <span></span>
        <span></span>
        <span></span>
    `;


    chatMessages.appendChild(
        typing
    );


    scrollChatToBottom();


    return typing;

}


/* =========================================================
   SCROLL CHAT
========================================================= */

function scrollChatToBottom() {

    if (!chatMessages) return;


    chatMessages.scrollTop =
        chatMessages.scrollHeight;

}


/* =========================================================
   LOCAL AI RESPONSE
========================================================= */

function localAIResponse(message) {

    const text =
        message.toLowerCase().trim();


    /* GREETING */

    if (
        text.includes("hello") ||
        text.includes("hi") ||
        text.includes("hey") ||
        text.includes("assalam")
    ) {

        return "Hey! 👋 I'm your FitAI Coach. Tell me your fitness goal and I'll help you create a practical plan.";

    }


    /* WEIGHT LOSS */

    if (
        text.includes("weight loss") ||
        text.includes("lose weight") ||
        text.includes("fat loss") ||
        text.includes("lose fat")
    ) {

        return "For healthy weight loss, focus on a sustainable calorie deficit, enough protein, strength training, daily movement, and consistent sleep. Avoid extreme crash diets.";

    }


    /* WEIGHT */

    if (
        text.includes("weight")
    ) {

        return "Your weight goal should be approached gradually. Combine a suitable calorie target with strength training, protein-rich meals, hydration, and consistent sleep.";

    }


    /* MUSCLE */

    if (
        text.includes("muscle") ||
        text.includes("muscle gain") ||
        text.includes("bulk") ||
        text.includes("build muscle")
    ) {

        return "For muscle growth, prioritize progressive strength training, adequate protein, enough calories, hydration, and around 7–9 hours of sleep.";

    }


    /* PROTEIN */

    if (
        text.includes("protein")
    ) {

        return "For people doing regular resistance training, a common target is around 1.6–2.2 g of protein per kg of body weight per day. Your ideal amount depends on your goals and overall diet.";

    }


    /* WORKOUT */

    if (
        text.includes("workout") ||
        text.includes("exercise") ||
        text.includes("gym") ||
        text.includes("training")
    ) {

        return "A balanced fitness routine can include strength training 3–4 days per week, cardio 2–3 days, mobility work, and at least one recovery day.";

    }


    /* CHEST */

    if (
        text.includes("chest")
    ) {

        return "For chest development, focus on movements such as push-ups, bench press, incline press, and chest fly variations. Use progressive overload and maintain good technique.";

    }


    /* ABS */

    if (
        text.includes("abs") ||
        text.includes("six pack")
    ) {

        return "Visible abs require both abdominal training and appropriate overall body-fat levels. Combine core exercises with strength training, nutrition, and consistent activity.";

    }


    /* DIET */

    if (
        text.includes("diet") ||
        text.includes("food") ||
        text.includes("meal") ||
        text.includes("eat")
    ) {

        return "Build meals around protein, vegetables or fruit, whole-food carbohydrates, and healthy fats. Your calorie target should depend on your body stats and fitness goal.";

    }


    /* CALORIES */

    if (
        text.includes("calorie") ||
        text.includes("calories")
    ) {

        return "Calories depend on your age, sex, height, weight, activity level, and goal. FitAI can use your stored profile information to estimate a suitable daily target.";

    }


    /* WATER */

    if (
        text.includes("water") ||
        text.includes("hydration")
    ) {

        return "Stay hydrated throughout the day and increase fluids when you're exercising or sweating heavily. Your exact needs depend on activity, climate, diet, and individual factors.";

    }


    /* SLEEP */

    if (
        text.includes("sleep") ||
        text.includes("recovery")
    ) {

        return "Recovery is a major part of fitness. Aim for consistent, quality sleep and include recovery days in your training routine.";

    }


    /* BMI */

    if (
        text.includes("bmi")
    ) {

        return "BMI is calculated using weight and height. It can be useful as a screening measure, but it does not directly measure body composition or muscle mass.";

    }


    /* MOTIVATION */

    if (
        text.includes("motivation") ||
        text.includes("lazy") ||
        text.includes("motivate")
    ) {

        return "Don't wait for motivation. Start with a small action today — even a 10-minute workout is better than doing nothing. Consistency beats perfection.";

    }


    /* DEFAULT */

    return "I can help you with workouts, nutrition, weight management, muscle building, recovery, BMI, calories, and fitness planning. Try asking me something specific!";

}


/* =========================================================
   REAL AI REQUEST
========================================================= */

async function getAIResponse(message) {

    /*
       No backend configured.
       Use local AI response system.
    */

    if (!AI_API_URL) {

        await new Promise(
            resolve => {

                setTimeout(
                    resolve,
                    700
                );

            }
        );


        return localAIResponse(
            message
        );

    }


    try {

        const response =
            await fetch(
                AI_API_URL,
                {

                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({
                        message: message
                    })

                }
            );


        if (!response.ok) {

            throw new Error(
                "AI server returned an error."
            );

        }


        const data =
            await response.json();


        return (
            data.reply ||
            data.response ||
            data.message ||
            "I couldn't generate a response."
        );


    } catch (error) {

        console.error(
            "AI request error:",
            error
        );


        return localAIResponse(
            message
        );

    }

}


/* =========================================================
   SEND CHAT MESSAGE
========================================================= */

async function sendChatMessage() {

    if (!chatInput) {

        console.error(
            "FitAI: #chatInput not found."
        );

        return;
    }


    const message =
        chatInput.value.trim();


    if (!message) {

        aiShowToast(
            "Please type a message.",
            "error"
        );

        chatInput.focus();

        return;
    }


    /*
       Add user message
    */

    addUserMessage(
        message
    );


    /*
       Clear input
    */

    chatInput.value = "";


    /*
       Disable send button
    */

    if (sendChatBtn) {

        sendChatBtn.disabled =
            true;

    }


    /*
       Typing indicator
    */

    const typing =
        addTypingMessage();


    try {

        const response =
            await getAIResponse(
                message
            );


        if (typing) {

            typing.remove();

        }


        addBotMessage(
            response
        );


    } catch (error) {

        console.error(
            "Chat error:",
            error
        );


        if (typing) {

            typing.remove();

        }


        addBotMessage(
            "Sorry, something went wrong. Please try again."
        );

    }


    /*
       Enable send button
    */

    if (sendChatBtn) {

        sendChatBtn.disabled =
            false;

    }


    if (chatInput) {

        chatInput.focus();

    }

}


/* =========================================================
   CHAT EVENTS
========================================================= */

if (sendChatBtn) {

    sendChatBtn.addEventListener(
        "click",
        sendChatMessage
    );

}


if (chatInput) {

    chatInput.addEventListener(
        "keydown",
        event => {

            if (
                event.key === "Enter" &&
                !event.shiftKey
            ) {

                event.preventDefault();

                sendChatMessage();

            }

        }
    );

}


if (closeChatBtn) {

    closeChatBtn.addEventListener(
        "click",
        closeChatModal
    );

}


if (chatModal) {

    chatModal.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                chatModal
            ) {

                closeChatModal();

            }

        }
    );

}


/* =========================================================
   DASHBOARD AI BUTTONS
========================================================= */

const existingAskCoachBtn =
    aiSelect("#askCoachBtn");


const existingOpenChatBtn =
    aiSelect("#openChatBtn");


if (existingAskCoachBtn) {

    existingAskCoachBtn.addEventListener(
        "click",
        event => {

            event.preventDefault();

            openChatModal();

        }
    );

}


if (existingOpenChatBtn) {

    existingOpenChatBtn.addEventListener(
        "click",
        event => {

            event.preventDefault();

            openChatModal();

        }
    );

}


/* =========================================================
   BODY ANALYSIS
========================================================= */

const bodyAnalysisBtnAI =
    aiSelect("#bodyAnalysisBtn");


const bodyAnalysisModal =
    aiSelect("#bodyAnalysisModal");


const bodyImageInput =
    aiSelect("#bodyImageInput");


const bodyImagePreview =
    aiSelect("#bodyImagePreview");


const analyzeBodyBtn =
    aiSelect("#analyzeBodyBtn");


const analysisResult =
    aiSelect("#analysisResult");


const closeAnalysisBtn =
    aiSelect("#closeAnalysisBtn");


/* =========================================================
   OPEN BODY ANALYSIS
========================================================= */

function openBodyAnalysis() {

    if (!bodyAnalysisModal) {

        aiShowToast(
            "Body analysis UI is not available.",
            "error"
        );

        return;

    }


    bodyAnalysisModal.classList.add(
        "active"
    );

}


/* =========================================================
   CLOSE BODY ANALYSIS
========================================================= */

function closeBodyAnalysis() {

    if (bodyAnalysisModal) {

        bodyAnalysisModal.classList.remove(
            "active"
        );

    }

}


/* =========================================================
   IMAGE SELECTION
========================================================= */

if (bodyImageInput) {

    bodyImageInput.addEventListener(
        "change",
        event => {

            const file =
                event.target.files[0];


            if (!file) return;


            if (
                !file.type.startsWith(
                    "image/"
                )
            ) {

                aiShowToast(
                    "Please select an image file.",
                    "error"
                );

                return;

            }


            if (
                file.size >
                10 * 1024 * 1024
            ) {

                aiShowToast(
                    "Image must be smaller than 10MB.",
                    "error"
                );

                return;

            }


            selectedBodyImage =
                file;


            if (bodyImagePreview) {

                const imageURL =
                    URL.createObjectURL(
                        file
                    );


                bodyImagePreview.src =
                    imageURL;


                bodyImagePreview.style.display =
                    "block";

            }


            aiShowToast(
                "Photo selected successfully."
            );

        }
    );

}


/* =========================================================
   IMAGE TO BASE64
========================================================= */

function imageToBase64(file) {

    return new Promise(
        (resolve, reject) => {

            const reader =
                new FileReader();


            reader.onload =
                () => {

                    resolve(
                        reader.result
                    );

                };


            reader.onerror =
                () => {

                    reject(
                        new Error(
                            "Unable to read image."
                        )
                    );

                };


            reader.readAsDataURL(
                file
            );

        }
    );

}


/* =========================================================
   LOCAL BODY ANALYSIS
========================================================= */

function generateLocalBodyAnalysis() {

    return {

        summary:
            "Photo received successfully. For a reliable assessment, combine visual information with height, weight, measurements, training history, and your fitness goal.",

        observations: [

            "Use consistent lighting and camera angle for progress photos.",

            "Track waist, weight, strength, and endurance alongside photos.",

            "Avoid judging health or body-fat percentage from a photo alone."

        ],

        recommendations: [

            "Continue progressive training.",

            "Maintain adequate protein and hydration.",

            "Take progress photos under similar conditions every few weeks."

        ]

    };

}


/* =========================================================
   DISPLAY BODY ANALYSIS
========================================================= */

function displayBodyAnalysis(result) {

    if (!analysisResult) return;


    analysisResult.innerHTML = "";


    const summary =
        document.createElement(
            "div"
        );


    summary.className =
        "analysis-summary";


    summary.textContent =
        result.summary ||
        "Analysis completed.";


    analysisResult.appendChild(
        summary
    );


    if (
        Array.isArray(
            result.observations
        )
    ) {

        const heading =
            document.createElement(
                "h4"
            );


        heading.textContent =
            "Observations";


        analysisResult.appendChild(
            heading
        );


        const list =
            document.createElement(
                "ul"
            );


        result.observations.forEach(
            item => {

                const li =
                    document.createElement(
                        "li"
                    );


                li.textContent =
                    item;


                list.appendChild(
                    li
                );

            }
        );


        analysisResult.appendChild(
            list
        );

    }


    if (
        Array.isArray(
            result.recommendations
        )
    ) {

        const heading =
            document.createElement(
                "h4"
            );


        heading.textContent =
            "Recommendations";


        analysisResult.appendChild(
            heading
        );


        const list =
            document.createElement(
                "ul"
            );


        result.recommendations.forEach(
            item => {

                const li =
                    document.createElement(
                        "li"
                    );


                li.textContent =
                    item;


                list.appendChild(
                    li
                );

            }
        );


        analysisResult.appendChild(
            list
        );

    }

}


/* =========================================================
   ANALYZE BODY PHOTO
========================================================= */

async function analyzeBodyPhoto() {

    if (!selectedBodyImage) {

        aiShowToast(
            "Please select a body photo first.",
            "error"
        );

        return;

    }


    if (analyzeBodyBtn) {

        analyzeBodyBtn.disabled =
            true;


        analyzeBodyBtn.textContent =
            "Analyzing...";

    }


    try {

        /*
           Local demo analysis
        */

        if (!AI_API_URL) {

            await new Promise(
                resolve =>
                    setTimeout(
                        resolve,
                        1200
                    )
            );


            const result =
                generateLocalBodyAnalysis();


            displayBodyAnalysis(
                result
            );


            aiShowToast(
                "Photo analysis completed."
            );


            return;

        }


        const image =
            await imageToBase64(
                selectedBodyImage
            );


        const response =
            await fetch(
                AI_API_URL,
                {

                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({

                        type:
                            "body-analysis",

                        image:
                            image

                    })

                }
            );


        if (!response.ok) {

            throw new Error(
                "Body analysis server error."
            );

        }


        const result =
            await response.json();


        displayBodyAnalysis(
            result
        );


        aiShowToast(
            "AI body analysis completed."
        );


    } catch (error) {

        console.error(
            "Body analysis error:",
            error
        );


        aiShowToast(
            "Analysis failed. Please try again.",
            "error"
        );

    } finally {

        if (analyzeBodyBtn) {

            analyzeBodyBtn.disabled =
                false;


            analyzeBodyBtn.textContent =
                "Analyze Photo";

        }

    }

}


/* =========================================================
   BODY ANALYSIS EVENTS
========================================================= */

if (bodyAnalysisBtnAI) {

    bodyAnalysisBtnAI.addEventListener(
        "click",
        event => {

            event.preventDefault();

            openBodyAnalysis();

        }
    );

}


if (analyzeBodyBtn) {

    analyzeBodyBtn.addEventListener(
        "click",
        analyzeBodyPhoto
    );

}


if (closeAnalysisBtn) {

    closeAnalysisBtn.addEventListener(
        "click",
        closeBodyAnalysis
    );

}


if (bodyAnalysisModal) {

    bodyAnalysisModal.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                bodyAnalysisModal
            ) {

                closeBodyAnalysis();

            }

        }
    );

}


/* =========================================================
   FITNESS ANALYTICS
========================================================= */

function calculateFitnessAnalytics(data) {

    const onboarding =
        data?.onboarding || {};


    const workout =
        data?.workout || {};


    const nutrition =
        data?.nutrition || {};


    const weight =
        Number(
            onboarding.weight
        ) || 0;


    const height =
        Number(
            onboarding.height
        ) || 0;


    const streak =
        Number(
            data?.streak ||
            data?.currentStreak
        ) || 0;


    const score =
        Number(
            data?.fitnessScore ||
            data?.score
        ) || 0;


    const workoutProgress =
        Number(
            workout.progress
        ) || 0;


    const calories =
        Number(
            nutrition.calories
        ) || 0;


    const consumed =
        Number(
            nutrition.consumedCalories ||
            nutrition.caloriesConsumed
        ) || 0;


    let bmi = 0;


    if (
        weight > 0 &&
        height > 0
    ) {

        const heightMeters =
            height / 100;


        bmi =
            weight /
            (
                heightMeters *
                heightMeters
            );

    }


    let bmiCategory =
        "Unknown";


    if (bmi > 0) {

        if (bmi < 18.5) {

            bmiCategory =
                "Underweight";

        } else if (bmi < 25) {

            bmiCategory =
                "Healthy range";

        } else if (bmi < 30) {

            bmiCategory =
                "Overweight";

        } else {

            bmiCategory =
                "Obesity range";

        }

    }


    let calorieStatus =
        "No calorie target available";


    if (calories > 0) {

        const difference =
            calories -
            consumed;


        if (difference > 0) {

            calorieStatus =
                difference +
                " kcal remaining";

        } else {

            calorieStatus =
                "Daily calorie target reached";

        }

    }


    return {

        bmi:
            bmi > 0
                ? bmi.toFixed(1)
                : "--",

        bmiCategory:
            bmiCategory,

        streak:
            streak,

        fitnessScore:
            Math.round(score),

        workoutProgress:
            Math.round(workoutProgress),

        calorieStatus:
            calorieStatus

    };

}


/* =========================================================
   LOAD FIREBASE ANALYTICS
========================================================= */

async function loadFitnessAnalytics() {

    if (
        typeof database === "undefined" ||
        !database
    ) {

        console.warn(
            "FitAI: Firebase database unavailable."
        );

        return null;

    }


    if (
        typeof auth === "undefined" ||
        !auth ||
        !auth.currentUser
    ) {

        console.warn(
            "FitAI: No authenticated user."
        );

        return null;

    }


    try {

        const snapshot =
            await database
                .ref(
                    "users/" +
                    auth.currentUser.uid
                )
                .once("value");


        const data =
            snapshot.val() || {};


        const analytics =
            calculateFitnessAnalytics(
                data
            );


        console.log(
            "FitAI Analytics:",
            analytics
        );


        return analytics;


    } catch (error) {

        console.error(
            "Analytics error:",
            error
        );


        return null;

    }

}


/* =========================================================
   INITIALIZE AI FEATURES
========================================================= */

function initializeAIFeatures() {

    console.log(
        "FitAI AI Coach initialized successfully."
    );


    /*
       Check Firebase authentication
    */

    if (
        typeof auth !== "undefined" &&
        auth
    ) {

        auth.onAuthStateChanged(
            async user => {

                if (!user) {

                    console.warn(
                        "FitAI: User not logged in."
                    );

                    return;

                }


                console.log(
                    "FitAI user:",
                    user.email
                );


                const analytics =
                    await loadFitnessAnalytics();


                if (analytics) {

                    console.log(
                        "AI Fitness Analytics ready:",
                        analytics
                    );

                }

            }
        );

    }

}


/* =========================================================
   START
========================================================= */

if (
    document.readyState ===
    "loading"
) {

    document.addEventListener(
        "DOMContentLoaded",
        initializeAIFeatures
    );

} else {

    initializeAIFeatures();

}