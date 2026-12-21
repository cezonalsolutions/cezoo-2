
(function () {

    "use strict";

    const middle = document.getElementById("czHeaderMiddle");

    if (!middle) return;
    if (document.getElementById("czPullSpinnerMount")) return;

    /* CHANGE HERE - SPINNER COLORS */

    const COLOR_ONE = "#FFD600";
    const COLOR_TWO = "#16A34A";

    /* CHANGE HERE - SPINNER SPEED */

    const SPINNER_SPEED = "0.28s";
    const MIN_PULL = 12;
    const REFRESH_DISTANCE = 65;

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

        #czPullSpinnerMount {
            position: absolute;
            top: -5px;
            left: 50%;

            width: 34px;
            height: 34px;

            display: flex;
            align-items: center;
            justify-content: center;

            /* NO BACKGROUND OR SHADOW */

            background: transparent;
            box-shadow: none;
            border: none;

            transform: translate(-50%, -50%) scale(0.6);

            opacity: 0;
            visibility: hidden;

            pointer-events: none;

            transition:
                opacity 0.12s ease,
                transform 0.12s ease;
        }

        #czPullSpinnerMount.czPullVisible {
            opacity: 1;
            visibility: visible;
            transform: translate(-50%, -50%) scale(1);
        }

        /* YELLOW AND GREEN SPINNER */

        #czPullSpinnerCircle {
            width: 25px;
            height: 25px;

            border-radius: 50%;

            background: conic-gradient(
                ${COLOR_ONE} 0deg,
                ${COLOR_TWO} 140deg,
                ${COLOR_TWO} 240deg,
                transparent 310deg,
                transparent 360deg
            );

            -webkit-mask: radial-gradient(
                farthest-side,
                transparent calc(100% - 3px),
                #000 calc(100% - 2.5px)
            );

            mask: radial-gradient(
                farthest-side,
                transparent calc(100% - 3px),
                #000 calc(100% - 2.5px)
            );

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

    /* CREATE SPINNER */

    const spinner = document.createElement("div");

    spinner.id = "czPullSpinnerMount";

    spinner.innerHTML = `
        <div id="czPullSpinnerCircle"></div>
    `;

    middle.appendChild(spinner);

    /* PULL VARIABLES */

    let startX = 0;
    let startY = 0;
    let pullDistance = 0;

    let canPull = false;
    let refreshing = false;

    function showSpinner() {
        spinner.classList.add("czPullVisible");
    }

    function hideSpinner() {
        spinner.classList.remove("czPullVisible");
    }

    /* TOUCH START */

    document.addEventListener("touchstart", function (e) {

        if (refreshing || e.touches.length !== 1) return;

        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;

        pullDistance = 0;

        canPull = window.scrollY <= 0;

    }, { passive: true });

    /* TOUCH MOVE */

    document.addEventListener("touchmove", function (e) {

        if (!canPull || refreshing) return;

        if (e.touches.length !== 1) return;

        const moveX = e.touches[0].clientX - startX;
        const moveY = e.touches[0].clientY - startY;

        /* IGNORE HORIZONTAL SWIPE */

        if (Math.abs(moveX) > Math.abs(moveY)) {

            canPull = false;
            hideSpinner();

            return;
        }

        /* ONLY DOWNWARD PULL */

        if (moveY <= 0 || window.scrollY > 0) {

            pullDistance = 0;
            hideSpinner();

            return;
        }

        /* PREVENT CONTENT MOVEMENT */

        if (e.cancelable) {
            e.preventDefault();
        }

        pullDistance = moveY;

        if (pullDistance >= MIN_PULL) {

            showSpinner();

        } else {

            hideSpinner();

        }

    }, { passive: false });

    /* TOUCH RELEASE */

    document.addEventListener("touchend", function () {

        if (refreshing) return;

        if (canPull && pullDistance >= REFRESH_DISTANCE) {

            refreshing = true;

            showSpinner();

            setTimeout(function () {

                window.location.reload();

            }, 500);

        } else {

            hideSpinner();

        }

        canPull = false;
        pullDistance = 0;

    }, { passive: true });

    /* TOUCH CANCEL */

    document.addEventListener("touchcancel", function () {

        canPull = false;
        pullDistance = 0;

        if (!refreshing) {
            hideSpinner();
        }

    }, { passive: true });

})();
