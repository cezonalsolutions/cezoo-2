
(function () {

    "use strict";

    const middle = document.getElementById("czHeaderMiddle");

    if (!middle) return;
    if (document.getElementById("czPullSpinnerMount")) return;

    /* CHANGE HERE - SPINNER COLORS */

    const COLOR_ONE = "#FFD600";
    const COLOR_TWO = "#16A34A";

    /* CHANGE HERE - SPINNER SETTINGS */

   /* CHANGE HERE - SPINNER SETTINGS */

const SPINNER_SIZE = 26;
const SPINNER_SPEED = "0.35s";

/* CHANGE HERE - SPINNER POSITION */

const SPINNER_TOP = 13;

const MIN_PULL = 12;
    /* CREATE SPINNER CSS */

    const style = document.createElement("style");

    style.id = "czPullSpinnerStyle";

    style.textContent = `

        #czHeaderMiddle {
            position: relative;
            width: 100%;
            height: 0;
            z-index: 99999;
            overflow: visible;
        }

        /* SPINNER CONTAINER */

        #czPullSpinnerMount {
            position: absolute;
            top: ${SPINNER_TOP}px;
            left: 50%;

            width: ${SPINNER_SIZE}px;
            height: ${SPINNER_SIZE}px;

            display: flex;
            align-items: center;
            justify-content: center;

            background: transparent;
            border: none;
            box-shadow: none;

            opacity: 0;
            visibility: hidden;

            transform: translate(-50%, -50%) scale(0.7);

            pointer-events: none;

            transition:
                opacity 0.18s ease,
                transform 0.18s ease,
                visibility 0.18s;
        }

        /* SHOW SPINNER */

        #czPullSpinnerMount.czPullVisible {
            opacity: 1;
            visibility: visible;

            transform: translate(-50%, -50%) scale(1);
        }

        /* SMOOTH ROUNDED SPINNER */

        #czPullSpinnerCircle {
            width: 100%;
            height: 100%;

            display: block;
            overflow: visible;

            transform-origin: center;

            animation: czPullFastSpin
                       ${SPINNER_SPEED}
                       linear infinite;

            animation-play-state: paused;
        }

        #czPullSpinnerMount.czPullVisible
        #czPullSpinnerCircle {
            animation-play-state: running;
        }

        @keyframes czPullFastSpin {

            from {
                transform: rotate(0deg);
            }

            to {
                transform: rotate(360deg);
            }

        }

        html, body {
            overscroll-behavior-y: none;
        }

    `;

    document.head.appendChild(style);

    /* CREATE SVG SPINNER */

    const spinner = document.createElement("div");

    spinner.id = "czPullSpinnerMount";

    spinner.innerHTML = `

        <svg id="czPullSpinnerCircle"
             viewBox="0 0 40 40"
             xmlns="http://www.w3.org/2000/svg">

            <defs>

                <linearGradient
                    id="czPullSpinnerGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%">

                    <stop offset="0%"
                          stop-color="${COLOR_ONE}"/>

                    <stop offset="40%"
                          stop-color="${COLOR_ONE}"/>

                    <stop offset="75%"
                          stop-color="#86C900"/>

                    <stop offset="100%"
                          stop-color="${COLOR_TWO}"/>

                </linearGradient>

            </defs>

            <circle cx="20"
                    cy="20"
                    r="15"
                    fill="none"
                    stroke="url(#czPullSpinnerGradient)"
                    stroke-width="4.5"
                    stroke-linecap="round"
                    stroke-dasharray="70 24.25"/>

        </svg>

    `;

    middle.appendChild(spinner);

    /* PULL VARIABLES */

    let startX = 0;
    let startY = 0;
    let canPull = false;

    let hideTimer = null;

    /* SHOW SPINNER */

    function showSpinner() {

        clearTimeout(hideTimer);

        spinner.classList.add("czPullVisible");

    }

    /* HIDE SPINNER */

    function hideSpinner() {

        clearTimeout(hideTimer);

        spinner.classList.remove("czPullVisible");

    }

    /* TOUCH START */

    document.addEventListener("touchstart", function (e) {

        if (e.touches.length !== 1) {

            canPull = false;
            hideSpinner();

            return;

        }

        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;

        canPull = window.scrollY <= 0;

    }, { passive: true });

    /* TOUCH MOVE */

    document.addEventListener("touchmove", function (e) {

        if (!canPull) return;

        if (e.touches.length !== 1) {

            canPull = false;
            hideSpinner();

            return;

        }

        const moveX = e.touches[0].clientX - startX;
        const moveY = e.touches[0].clientY - startY;

        /* IGNORE HORIZONTAL SWIPES */

        if (Math.abs(moveX) > Math.abs(moveY)) {

            canPull = false;
            hideSpinner();

            return;
        }

        /* ONLY DOWNWARD PULL */

        if (moveY <= 0 || window.scrollY > 0) {

            hideSpinner();

            return;
        }

        /* PREVENT CONTENT MOVEMENT */

        if (e.cancelable) {

            e.preventDefault();

        }

        /* SHOW SPINNER */

        if (moveY >= MIN_PULL) {

            showSpinner();

        } else {

            hideSpinner();

        }

    }, { passive: false });

    /* TOUCH RELEASE - NO PAGE REFRESH */

    document.addEventListener("touchend", function () {

        canPull = false;

        clearTimeout(hideTimer);

        hideTimer = setTimeout(function () {

            hideSpinner();

        }, 250);

    }, { passive: true });

    /* TOUCH CANCEL */

    document.addEventListener("touchcancel", function () {

        canPull = false;

        hideSpinner();

    }, { passive: true });

})();
