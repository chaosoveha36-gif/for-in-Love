
/* ==============================
   GENERAL
============================== */

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Kantumruy Pro', sans-serif;
    min-height: 100vh;
    overflow: hidden;
    background: #ffe4ec;
}

/* ==============================
   BACKGROUND VIDEO
============================== */

.background-video {
    position: fixed;
    inset: 0;

    width: 100%;
    height: 100%;

    object-fit: cover;
    z-index: -3;
}

.background-overlay {
    position: fixed;
    inset: 0;

    background: linear-gradient(
        135deg,
        rgba(255, 71, 126, 0.72),
        rgba(90, 20, 80, 0.55)
    );

    z-index: -2;
}

/* ==============================
   LOADING
============================== */

#preloader {
    position: fixed;
    inset: 0;

    background: linear-gradient(
        135deg,
        #ff477e,
        #ff9bb8
    );

    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;

    z-index: 9999;

    transition: opacity .5s ease;
}

#preloader p {
    color: white;
    margin-top: 15px;
    font-size: 16px;
}

.loader-heart {
    font-size: 55px;
    animation: heartbeat 1s infinite;
}

/* ==============================
   MAIN CONTAINER
============================== */

.container {
    min-height: 100vh;

    display: flex;
    justify-content: center;
    align-items: center;

    padding: 20px;
}

/* ==============================
   LOVE CARD
============================== */

.love-card {
    width: 100%;
    max-width: 750px;

    padding: 50px 35px;

    text-align: center;

    background: rgba(255, 255, 255, .90);

    border: 1px solid rgba(255, 255, 255, .7);

    border-radius: 30px;

    box-shadow:
        0 20px 60px rgba(80, 0, 40, .25);

    backdrop-filter: blur(15px);

    animation: appear 1s ease;
}

/* ==============================
   TITLE
============================== */

.top-icon {
    font-size: 55px;
    animation: heartbeat 1.5s infinite;
}

.subtitle {
    color: #e84375;
    font-size: 16px;
    font-weight: 700;
    margin-top: 10px;
}

#title {
    font-family: 'Battambang', sans-serif;

    font-size: 34px;
    font-weight: 700;

    color: #e84375;

    line-height: 1.8;

    margin: 25px 0 15px;
}

#desc {
    font-size: 18px;
    line-height: 1.9;
    color: #777;
}

/* ==============================
   BUTTONS
============================== */

.button-area {
    display: flex;
    justify-content: center;
    align-items: center;

    gap: 25px;

    margin-top: 45px;

    min-height: 65px;
}

.btn {
    min-width: 145px;

    padding: 13px 22px;

    border: none;
    border-radius: 50px;

    font-family: 'Kantumruy Pro', sans-serif;
    font-size: 16px;
    font-weight: 700;

    cursor: pointer;

    transition: all .3s ease;
}

.btn-yes {
    color: white;

    background: linear-gradient(
        135deg,
        #ff477e,
        #ff85a2
    );

    box-shadow: 0 8px 20px rgba(255, 71, 126, .3);
}

.btn-yes:hover {
    transform: translateY(-5px) scale(1.05);
    box-shadow: 0 12px 25px rgba(255, 71, 126, .4);
}

.btn-no {
    color: #e84375;
    background: #fff0f4;
    border: 2px solid #ff9bb8;
    position: fixed;
    z-index: 20;
}

.btn-no:hover {
    background: #ffe1e9;
}

/* ==============================
   FOOTER
============================== */

.footer {
    margin-top: 55px;

    color: #d88b9e;
    font-size: 13px;
}

/* ==============================
   FLOATING HEARTS
============================== */

.hearts span {
    position: fixed;

    bottom: -50px;

    font-size: 25px;

    opacity: .7;

    animation: floatHeart 12s linear infinite;

    z-index: -1;
}

.hearts span:nth-child(1) {
    left: 10%;
    animation-delay: 0s;
}

.hearts span:nth-child(2) {
    left: 25%;
    animation-delay: 2s;
}

.hearts span:nth-child(3) {
    left: 40%;
    animation-delay: 4s;
}

.hearts span:nth-child(4) {
    left: 55%;
    animation-delay: 1s;
}

.hearts span:nth-child(5) {
    left: 70%;
    animation-delay: 3s;
}

.hearts span:nth-child(6) {
    left: 85%;
    animation-delay: 5s;
}

.hearts span:nth-child(7) {
    left: 95%;
    animation-delay: 6s;
}

/* ==============================
   SWEET ALERT
============================== */

.swal2-popup {
    border-radius: 25px !important;
    font-family: 'Kantumruy Pro', sans-serif !important;
}

.swal2-title {
    font-family: 'Battambang', sans-serif !important;
    color: #e84375 !important;
}

.swal2-html-container {
    line-height: 1.9 !important;
}

/* ==============================
   ANIMATIONS
============================== */

@keyframes heartbeat {
    0%, 100% {
        transform: scale(1);
    }

    50% {
        transform: scale(1.2);
    }
}

@keyframes appear {
    from {
        opacity: 0;
        transform: translateY(30px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes floatHeart {
    0% {
        transform: translateY(0) rotate(0);
        opacity: 0;
    }

    20% {
        opacity: .7;
    }

    100% {
        transform: translateY(-110vh) rotate(360deg);
        opacity: 0;
    }
}

/* ==============================
   RESPONSIVE MOBILE
============================== */

@media (max-width: 576px) {

    .love-card {
        padding: 35px 18px;
        border-radius: 22px;
    }

    .top-icon {
        font-size: 45px;
    }

    .subtitle {
        font-size: 13px;
    }

    #title {
        font-size: 23px;
        line-height: 1.9;
    }

    #desc {
        font-size: 15px;
    }

    .button-area {
        gap: 15px;
        margin-top: 35px;
    }

    .btn {
        min-width: 115px;
        padding: 11px 12px;
        font-size: 14px;
    }

    .footer {
        margin-top: 45px;
    }
}
