
(function () {

    "use strict";

    function initLocationPage() {

        const locationBlock =
            document.getElementById("czLocationBlock");

        if (!locationBlock) return;

        if (document.getElementById("czLocationPage")) return;


        /* =========================================
           CEZOO LOCATION PAGE CSS
        ========================================= */

        const style = document.createElement("style");

        style.id = "czLocationPageStyles";

        style.textContent = `

        #czLocationPage {
            --czLocGreen: #16a34a;

            position: fixed;
            inset: 0;
            width: 100%;
            height: 100dvh;

            background: #ffffff;
            z-index: 99999;

            display: none;
            flex-direction: column;

            font-family: 'Plus Jakarta Sans', sans-serif;
            box-sizing: border-box;
            overflow: hidden;

            -webkit-tap-highlight-color: transparent;
        }

        #czLocationPage.czLocPageOpen {
            display: flex;
        }

        #czLocationPage * {
            box-sizing: border-box;
        }


        /* TOP HEADER */

        .czLocPageHeader {
            width: 100%;
            display: flex;
            align-items: center;
            gap: 14px;
            padding: 38px 16px 16px;
        }


        /* LOCATION PAGE TITLE */

        #czLocPageTitle {
            margin: 0;
            font-size: 16px;
            font-weight: 500;
            letter-spacing: -0.3px;
            color: #45454d;
        }


        /* BACK BUTTON */

        .czLocBackBtn {
            width: 30px;
            height: 32px;

            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;

            padding: 0;
            margin: 0;

            border: none;
            outline: none;
            background: transparent;
            box-shadow: none;

            color: #141419;
            font-size: 19px;
            cursor: pointer;

            -webkit-tap-highlight-color: transparent;
        }


        /* SEARCH CONTAINER */

        .czLocSearchContainer {
            width: 100%;
            padding: 6px 14px 12px;
        }


        /* SEARCH BAR */

        .czLocSearchBox {
            box-sizing: border-box;
            width: 100%;
            height: 50px;

            display: flex;
            align-items: center;
            gap: 12px;

            padding: 0 15px;

            background: #ffffff;
            border: 1px solid #e5e5e5;
            border-radius: 12px;

            box-shadow: 0 3px 12px rgba(0, 0, 0, 0.04);

            -webkit-tap-highlight-color: transparent;
        }


        /* SEARCH SVG ICON */

        #czLocSearchIcon {
            width: 21px;
            height: 21px;

            flex-shrink: 0;

            fill: none;
            stroke: #9296a0;
            stroke-width: 1.6;
            stroke-linecap: round;
        }


        /* SEARCH INPUT */

        #czLocSearchInput {
            flex: 1;
            min-width: 0;
            width: 100%;
            height: 100%;

            padding: 0;
            margin: 0;

            border: none;
            outline: none;
            background: transparent;
            box-shadow: none;

            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 15px;
            font-weight: 400;
            letter-spacing: -0.3px;

            color: #141419;
        }

        #czLocSearchInput::placeholder {
            color: #9296a0;
            font-weight: 400;
            opacity: 1;
        }

        #czLocSearchInput::-webkit-search-cancel-button {
            display: none;
        }


        /* LOCATION ACTION BOXES */

        .czLocActions {
            width: 100%;

            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
            gap: 10px;

            padding: 2px 14px 16px;
            border: none;
        }


        /* INDIVIDUAL ACTION BOX */

        .czLocActionBtn {
            width: 100%;
            min-width: 0;
            height: 48px;

            display: flex;
            align-items: center;
            justify-content: center;
            gap: 6px;

            padding: 0 6px;
            margin: 0;

            background: #ffffff;
            border: 1px solid #e5e5e5;
            border-radius: 12px;

            outline: none;
            box-shadow: none;

            color: var(--czLocGreen);

            font-family: 'Plus Jakarta Sans', sans-serif;
            font-size: 12px;
            font-weight: 600;
            letter-spacing: -0.3px;

            white-space: nowrap;
            cursor: pointer;

            -webkit-tap-highlight-color: transparent;
        }

        .czLocActionBtn i {
            font-size: 16px;
            flex-shrink: 0;
        }

        .czLocActionBtn:active {
            background: #f5faf6;
            box-shadow: none;
        }


        /* SMALL MOBILE SCREENS */

        @media (max-width: 360px) {

            .czLocActions {
                gap: 8px;
            }

            .czLocActionBtn {
                font-size: 11px;
                gap: 5px;
            }

            .czLocActionBtn i {
                font-size: 14px;
            }

        }


        /* LOCATION SEARCH RESULTS */

        .czLocResults {
            flex: 1;
            min-height: 0;
            width: 100%;

            overflow-y: auto;
            overscroll-behavior: contain;

            background: #ffffff;

            -webkit-overflow-scrolling: touch;
        }


        /* LOCK HOME PAGE SCROLL */

        body.czLocationPageActive {
            overflow: hidden;
        }

        `;

        document.head.appendChild(style);


        /* =========================================
           CEZOO LOCATION PAGE HTML
        ========================================= */

        const locationPage =
            document.createElement("section");

        locationPage.id = "czLocationPage";

        locationPage.className = "czLocationPage";

        locationPage.setAttribute("aria-hidden", "true");

        locationPage.innerHTML = `

            <!-- TOP HEADER -->

            <header class="czLocPageHeader"
                    id="czLocPageHeader">

                <button class="czLocBackBtn"
                        id="czLocBackBtn"
                        type="button"
                        aria-label="Go back">

                    <i class="fa-solid fa-arrow-left"
                       id="czLocBackIcon"></i>

                </button>

                <h2 id="czLocPageTitle">
                    Search for location
                </h2>

            </header>


            <!-- SEARCH BAR -->

            <div class="czLocSearchContainer"
                 id="czLocSearchContainer">

                <div class="czLocSearchBox"
                     id="czLocSearchBox">

                    <svg id="czLocSearchIcon"
                         viewBox="0 0 24 24"
                         xmlns="http://www.w3.org/2000/svg">

                        <circle cx="10"
                                cy="10"
                                r="7.5"/>

                        <path d="M15.5 15.5L22 22"/>

                    </svg>

                    <input type="search"
                           id="czLocSearchInput"
                           placeholder="Search for your location"
                           aria-label="Search for your location"
                           autocomplete="off"
                           spellcheck="false">

                </div>

            </div>


            <!-- LOCATION ACTION BOXES -->

            <div class="czLocActions"
                 id="czLocActions">


                <!-- USE CURRENT LOCATION -->

                <button class="czLocActionBtn"
                        id="czLocCurrentBtn"
                        type="button">

                    <i class="fa-solid fa-location-crosshairs"
                       id="czLocCurrentIcon"></i>

                    <span id="czLocCurrentText">
                        Use current location
                    </span>

                </button>


                <!-- ADD NEW ADDRESS -->

                <button class="czLocActionBtn"
                        id="czLocAddAddressBtn"
                        type="button">

                    <i class="fa-solid fa-plus"
                       id="czLocAddAddressIcon"></i>

                    <span id="czLocAddAddressText">
                        Add new address
                    </span>

                </button>

            </div>


            <!-- LOCATION SEARCH RESULTS -->

            <div class="czLocResults"
                 id="czLocResults">

            </div>

        `;

        document.body.appendChild(locationPage);


        /* =========================================
           LOCATION PAGE FUNCTIONALITY
        ========================================= */

        const backButton =
            document.getElementById("czLocBackBtn");

        const searchInput =
            document.getElementById("czLocSearchInput");

        const searchBox =
            document.getElementById("czLocSearchBox");


        /* OPEN LOCATION PAGE */

        function openLocationPage() {

            locationPage.classList.add(
                "czLocPageOpen"
            );

            locationPage.setAttribute(
                "aria-hidden",
                "false"
            );

            document.body.classList.add(
                "czLocationPageActive"
            );

        }


        /* CLOSE LOCATION PAGE */

        function closeLocationPage() {

            searchInput.blur();

            locationPage.classList.remove(
                "czLocPageOpen"
            );

            locationPage.setAttribute(
                "aria-hidden",
                "true"
            );

            document.body.classList.remove(
                "czLocationPageActive"
            );

        }


        /* OPEN ON HEADER LOCATION TAP */

        locationBlock.addEventListener(
            "click",
            openLocationPage
        );


        /* CLOSE ON BACK BUTTON TAP */

        backButton.addEventListener(
            "click",
            closeLocationPage
        );


        /* SEARCH BOX FOCUS */

        searchBox.addEventListener(
            "click",
            function () {

                searchInput.focus();

            }
        );


        /* GLOBAL FUNCTIONS */

        window.czOpenLocationPage =
            openLocationPage;

        window.czCloseLocationPage =
            closeLocationPage;

    }


    /* =========================================
       INITIALIZE LOCATION PAGE
    ========================================= */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initLocationPage,
            { once: true }
        );

    } else {

        initLocationPage();

    }

})();
