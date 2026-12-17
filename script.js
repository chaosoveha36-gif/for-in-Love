
/* ==============================
   WEBSITE CONFIGURATION
============================== */

const CONFIG = {

    title: "តើអ្នកព្រមទទួលសារពិសេសពីខ្ញុំទេ? 🥰",

    desc: "អ្នកគឺជាមនុស្សពិសេសម្នាក់ ដែលខ្ញុំចង់ផ្ញើសារដ៏មានន័យជូន ❤️",

    introTitle: "សួស្តី មនុស្សពិសេស 💗",

    introDesc: "មានសារមួយចង់ប្រាប់អ្នក។ សូមចុចប៊ូតុងខាងក្រោម ដើម្បីចាប់ផ្តើម។",

    introImage: "horimiya.jpg",

    btnIntro: "ចាប់ផ្តើម 💕",

    btnYes: "ព្រមហើយ 💗",

    btnNo: "មិនទាន់ទេ 🙈",

    question: "តើអ្នកចង់ប្រាប់អ្វីមកខ្ញុំទេ? 💌",

    btnReply: "ផ្ញើសារ ❤️",

    reply: "អ្នកពិតជាមនុស្សពិសេសសម្រាប់ខ្ញុំ ❤️",

    mess: "អរគុណច្រើន! 🥰",

    messDesc: "សូមឱ្យអ្នកមានស្នាមញញឹម និងសុភមង្គលជារៀងរាល់ថ្ងៃ។",

    btnAccept: "អរគុណ 💗",

    messLink: ""

};


/* ==============================
   INITIALIZE WEBSITE
============================== */

document.addEventListener("DOMContentLoaded", function () {

    document.getElementById("title").textContent = CONFIG.title;

    document.getElementById("desc").textContent = CONFIG.desc;

    document.getElementById("yes").textContent = CONFIG.btnYes;

    document.getElementById("no").textContent = CONFIG.btnNo;

    // Loading
    setTimeout(function () {

        const loader = document.getElementById("preloader");

        loader.style.opacity = "0";

        setTimeout(function () {

            loader.style.display = "none";

            firstQuestion();

        }, 500);

    }, 1000);

    // Button events
    setupButtons();

});


/* ==============================
   FIRST POPUP
============================== */

function firstQuestion() {

    Swal.fire({

        title: CONFIG.introTitle,

        text: CONFIG.introDesc,

        imageUrl: CONFIG.introImage,

        imageWidth: 220,

        imageHeight: 220,

        imageAlt: "រូបភាពសារពិសេស",

        confirmButtonText: CONFIG.btnIntro,

        confirmButtonColor: "#ff477e",

        allowOutsideClick: false,

        customClass: {
            popup: "love-popup"
        }

    });

}


/* ==============================
   BUTTON EVENTS
============================== */

function setupButtons() {

    const yesButton = document.getElementById("yes");

    const noButton = document.getElementById("no");

    // Yes button
    yesButton.addEventListener("click", function () {

        showQuestion();

    });

    // No button - Desktop
    noButton.addEventListener("mouseenter", function () {

        moveButton();

    });

    // No button - Mobile
    noButton.addEventListener("touchstart", function (event) {

        event.preventDefault();

        moveButton();

    }, { passive: false });

    // No button - Click
    noButton.addEventListener("click", function () {

        moveButton();

    });

}


/* ==============================
   MOVE NO BUTTON
============================== */

function moveButton() {

    const noButton = document.getElementById("no");

    const padding = 15;

    const maxX = window.innerWidth - noButton.offsetWidth - padding;

    const maxY = window.innerHeight - noButton.offsetHeight - padding;

    const x = Math.max(padding, Math.random() * maxX);

    const y = Math.max(padding, Math.random() * maxY);

    noButton.style.left = x + "px";

    noButton.style.top = y + "px";

}


/* ==============================
   SHOW QUESTION
============================== */

function showQuestion() {

    Swal.fire({

        title: CONFIG.question,

        input: "text",

        inputPlaceholder: "សរសេរសាររបស់អ្នកនៅទីនេះ...",

        inputAttributes: {
            maxlength: 300
        },

        showCancelButton: true,

        confirmButtonText: CONFIG.btnReply,

        cancelButtonText: "បិទ",

        confirmButtonColor: "#ff477e",

        cancelButtonColor: "#999",

        width: 600,

        inputValidator: function (value) {

            if (!value || !value.trim()) {

                return "សូមសរសេរសារមុននឹងបន្ត ❤️";

            }

        }

    }).then(function (result) {

        if (result.isConfirmed) {

            showFinalMessage(result.value);

        }

    });

}


/* ==============================
   ESCAPE HTML
============================== */

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, function (char) {

        const entities = {

            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"

        };

        return entities[char];

    });

}


/* ==============================
   FINAL MESSAGE
============================== */

function showFinalMessage(userMessage) {

    Swal.fire({

        title: CONFIG.mess,

        html: `
            <div style="line-height:2;">

                <p>${escapeHTML(CONFIG.messDesc)}</p>

                <p style="color:#ff477e;font-weight:bold;">
                    ${escapeHTML(CONFIG.reply)}
                </p>

                <hr>

                <p>សាររបស់អ្នក៖</p>

                <p style="color:#e84375;">
                    ${escapeHTML(userMessage)}
                </p>

                <div style="font-size:45px;margin-top:15px;">
                    💗 🥰 💖
                </div>

            </div>
        `,

        confirmButtonText: CONFIG.btnAccept,

        confirmButtonColor: "#ff477e",

        width: 600

    }).then(function () {

        if (CONFIG.messLink) {

            window.location.href = CONFIG.messLink;

        }

    });

}
