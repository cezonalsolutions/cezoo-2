
(function () {

    "use strict";

    const $ = id => document.getElementById(id);

    let selectedLocation = null;
    let addressType = "Home";
    let focusTimer = null;


    /* =========================================
       INITIALIZE ADDRESS DETAILS PAGE
    ========================================= */

    function init() {

        if ($("czDetailsPage")) return;

        const style = document.createElement("style");

        style.id = "czDetailsStyles";

        style.textContent = `

        #czDetailsPage {

            --czDetailsGreen: #16a34a;
            --czDetailsBackground: #f3f4f6;
            --czDetailsInputBackground: #f3f4f6;

            position: fixed;
            top: 0;
            left: 0;

            width: 100%;
            height: 100dvh;
            max-height: 100dvh;

            background: var(--czDetailsBackground);

            display: none;
            flex-direction: column;

            z-index: 100001;

            font-family: 'Plus Jakarta Sans', sans-serif;
            color: #141419;

            overflow: hidden;

            touch-action: pan-y;
            overscroll-behavior: none;

            -webkit-tap-highlight-color: transparent;
        }

        #czDetailsPage.open {
            display: flex;
        }

        #czDetailsPage * {
            box-sizing: border-box;
        }

        #czDetailsPage button,
        #czDetailsPage input,
        #czDetailsPage textarea {
            font-family: inherit;
        }


        /* =====================================
           FIXED TOP HEADER
        ===================================== */

        #czDetailsHeader {

            position: relative;

            width: 100%;

            display: flex;
            align-items: center;
            gap: 12px;

            padding: 38px 16px 16px;

            background: #ffffff;

            flex: 0 0 auto;

            z-index: 10;
        }

        #czDetailsBack {

            width: 28px;
            height: 32px;

            display: flex;
            align-items: center;
            justify-content: center;

            flex-shrink: 0;

            border: none;
            outline: none;
            background: transparent;
            box-shadow: none;

            padding: 0;
            margin: 0;

            color: #45454d;
            font-size: 19px;

            cursor: pointer;

            -webkit-tap-highlight-color: transparent;
        }

        #czDetailsCityTitle {

            font-size: 14px;
            font-weight: 600;

            white-space: nowrap;

            max-width: 30%;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        #czDetailsHeaderDivider {

            width: 1px;
            height: 16px;

            background: #b4b4b4;

            flex-shrink: 0;
        }

        #czDetailsHeaderAddress {

            flex: 1;
            min-width: 0;

            font-size: 12px;
            font-weight: 400;

            color: #929292;

            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }


        /* =====================================
           FULLY SCROLLABLE FORM CONTENT
        ===================================== */

        #czDetailsContent {

            position: relative;

            flex: 1 1 0%;

            width: 100%;
            min-height: 0;
            height: 0;

            display: block;

            overflow-x: hidden;
            overflow-y: auto;

            padding: 20px 16px 30px;

            touch-action: pan-y;

            overscroll-behavior-y: contain;

            -webkit-overflow-scrolling: touch;

            scrollbar-width: none;

            scroll-padding-top: 16px;
            scroll-padding-bottom: 24px;
        }

        #czDetailsContent::-webkit-scrollbar {
            display: none;
        }


        /* SECTION TITLES */

        .czDetailsSectionTitle {

            font-size: 11px;
            font-weight: 550;

            letter-spacing: 1.2px;

            color: #9296a0;

            margin: 0 0 12px;
        }


        /* WHITE FORM CARDS */

        .czDetailsCard {

            width: 100%;
            height: auto;

            flex-shrink: 0;

            background: #ffffff;

            border-radius: 14px;

            padding: 12px;

            display: flex;
            flex-direction: column;
            gap: 13px;

            margin-bottom: 22px;

            overflow: visible;
        }

        #czDetailsLocationCard {

            margin-bottom: 0;
        }


        /* =====================================
           FLOATING LABEL INPUT FIELDS
        ===================================== */

        .czDetailsField {

            position: relative;

            width: 100%;
            min-height: 48px;

            flex-shrink: 0;
        }

        .czDetailsField input,
        .czDetailsField textarea {

            display: block;

            width: 100%;
            height: 48px;

            padding: 0 13px;
            margin: 0;

            background: var(--czDetailsInputBackground);

            border: 1px solid #dedfe2;
            border-radius: 12px;

            outline: none;
            box-shadow: none;

            font-size: 13px;
            font-weight: 400;

            color: #141419;

            transition: border-color .18s ease;

            appearance: none;
            -webkit-appearance: none;

            touch-action: manipulation;
        }

        .czDetailsField input::placeholder,
        .czDetailsField textarea::placeholder {

            color: transparent;
        }


        /* DEFAULT PLACEHOLDER LABEL */

        .czDetailsField label {

            position: absolute;

            left: 13px;
            top: 50%;

            transform: translateY(-50%);

            font-size: 13px;
            font-weight: 400;

            color: #929292;

            pointer-events: none;

            transition:

                top .18s ease,
                font-size .18s ease,
                color .18s ease;

            white-space: nowrap;
        }


        /* GREEN BORDER ON FOCUS */

        .czDetailsField input:focus,
        .czDetailsField textarea:focus {

            border-color: var(--czDetailsGreen);

            outline: none;
            box-shadow: none;
        }


        /* FLOATING LABEL ON FOCUS OR TYPING */

        .czDetailsField input:focus + label,
        .czDetailsField input:not(:placeholder-shown) + label,
        .czDetailsField textarea:focus + label,
        .czDetailsField textarea:not(:placeholder-shown) + label {

            top: 0;
            left: 11px;

            font-size: 10px;
            font-weight: 500;

            background: #ffffff;

            padding: 0 5px;
        }

        .czDetailsField input:focus + label,
        .czDetailsField textarea:focus + label {

            color: var(--czDetailsGreen);
        }


        /* =====================================
           AUTO DETECTED CITY AND ADDRESS
        ===================================== */

        .czDetailsReadonly {

            width: 100%;
            min-height: 48px;

            flex-shrink: 0;

            background: var(--czDetailsInputBackground);

            border: 1px solid #dedfe2;
            border-radius: 12px;

            padding: 8px 13px;

            display: flex;
            flex-direction: column;
            justify-content: center;

            gap: 3px;
        }

        .czDetailsReadonlyLabel {

            font-size: 10px;
            font-weight: 400;

            color: #929292;
        }

        .czDetailsReadonlyValue {

            font-size: 13px;
            font-weight: 500;

            line-height: 1.5;

            color: #141419;

            overflow-wrap: anywhere;
        }


        /* =====================================
           HOME / OFFICE / OTHERS
        ===================================== */

        #czDetailsTypes {

            width: 100%;

            display: grid;

            grid-template-columns:
                repeat(3, minmax(0, 1fr));

            gap: 8px;

            flex-shrink: 0;
        }

        .czDetailsType {

            height: 42px;
            min-width: 0;

            display: flex;
            align-items: center;
            justify-content: center;

            gap: 6px;

            padding: 0 5px;
            margin: 0;

            background: #f3f4f6;

            border: 1px solid #dedfe2;
            border-radius: 12px;

            outline: none;
            box-shadow: none;

            font-size: 12px;
            font-weight: 500;

            color: #929292;

            cursor: pointer;

            -webkit-tap-highlight-color: transparent;
        }

        .czDetailsType i {

            font-size: 13px;
            flex-shrink: 0;
        }

        .czDetailsType.active {

            background: #e6f6eb;

            border-color: var(--czDetailsGreen);

            color: var(--czDetailsGreen);
        }


        /* =====================================
           FIXED SAVE ADDRESS FOOTER
        ===================================== */

        #czDetailsFooter {

            position: relative;

            flex: 0 0 auto;

            width: 100%;

            bottom: auto;

            padding: 12px 16px
                calc(12px + env(safe-area-inset-bottom, 0px));

            background: #ffffff;

            z-index: 10;
        }

        #czDetailsSave {

            width: 100%;
            height: 48px;

            flex-shrink: 0;

            display: flex;
            align-items: center;
            justify-content: center;

            background: var(--czDetailsGreen);

            border: none;
            border-radius: 12px;

            outline: none;
            box-shadow: none;

            font-size: 14px;
            font-weight: 600;

            color: #ffffff;

            cursor: pointer;

            -webkit-tap-highlight-color: transparent;
        }

        #czDetailsSave:active {

            background: #128b3e;
        }

        #czDetailsSave:disabled {

            opacity: .6;
            cursor: default;
        }


        /* =====================================
           VALIDATION ERROR
        ===================================== */

        .czDetailsField.error input {

            border-color: #dc2626;
        }

        .czDetailsField.error label {

            color: #dc2626;
        }

        #czDetailsError {

            display: none;

            font-size: 11px;
            font-weight: 500;

            color: #dc2626;

            margin: 0 0 8px;
        }


        /* =====================================
           KEYBOARD OPEN
        ===================================== */

        #czDetailsPage.keyboard-open #czDetailsFooter {

            padding-bottom: 12px;
        }


        /* SMALL MOBILE SCREENS */

        @media (max-width: 350px) {

            #czDetailsContent {

                padding-left: 12px;
                padding-right: 12px;
            }

            .czDetailsType {

                font-size: 11px;
                gap: 4px;
            }

        }


        /* REDUCED MOTION */

        @media (prefers-reduced-motion: reduce) {

            #czDetailsPage * {

                transition: none !important;
            }

        }

        `;

        document.head.appendChild(style);


        /* =========================================
           ADDRESS DETAILS PAGE HTML
        ========================================= */

        const page = document.createElement("section");

        page.id = "czDetailsPage";

        page.setAttribute("aria-hidden", "true");

        page.innerHTML = `

        <!-- FIXED TOP HEADER -->

        <header id="czDetailsHeader">

            <button id="czDetailsBack"
                    type="button"
                    aria-label="Go back">

                <i class="fa-solid fa-arrow-left"
                   id="czDetailsBackIcon"></i>

            </button>

            <span id="czDetailsCityTitle"></span>

            <span id="czDetailsHeaderDivider"></span>

            <span id="czDetailsHeaderAddress"></span>

        </header>


        <!-- SCROLLABLE CONTENT -->

        <main id="czDetailsContent">


            <!-- RECEIVER DETAILS -->

            <h3 class="czDetailsSectionTitle"
                id="czDetailsReceiverTitle">

                RECEIVER DETAILS

            </h3>

            <div class="czDetailsCard"
                 id="czDetailsReceiverCard">


                <!-- RECEIVER NAME -->

                <div class="czDetailsField"
                     id="czDetailsNameField">

                    <input id="czDetailsName"
                           type="text"
                           placeholder=" "
                           autocomplete="name"
                           maxlength="80">

                    <label for="czDetailsName"
                           id="czDetailsNameLabel">

                        Receiver Name

                    </label>

                </div>


                <!-- RECEIVER MOBILE -->

                <div class="czDetailsField"
                     id="czDetailsMobileField">

                    <input id="czDetailsMobile"
                           type="tel"
                           inputmode="numeric"
                           placeholder=" "
                           autocomplete="tel-national"
                           maxlength="10">

                    <label for="czDetailsMobile"
                           id="czDetailsMobileLabel">

                        Receiver Mobile

                    </label>

                </div>

            </div>


            <!-- LOCATION DETAILS -->

            <h3 class="czDetailsSectionTitle"
                id="czDetailsLocationTitle">

                LOCATION DETAILS

            </h3>

            <div class="czDetailsCard"
                 id="czDetailsLocationCard">


                <!-- ADDRESS TYPE -->

                <div id="czDetailsTypes">


                    <!-- HOME -->

                    <button class="czDetailsType active"
                            id="czDetailsHome"
                            data-type="Home"
                            aria-pressed="true"
                            type="button">

                        <i class="fa-solid fa-house"
                           id="czDetailsHomeIcon"></i>

                        <span id="czDetailsHomeText">

                            Home

                        </span>

                    </button>


                    <!-- OFFICE -->

                    <button class="czDetailsType"
                            id="czDetailsOffice"
                            data-type="Office"
                            aria-pressed="false"
                            type="button">

                        <i class="fa-solid fa-briefcase"
                           id="czDetailsOfficeIcon"></i>

                        <span id="czDetailsOfficeText">

                            Office

                        </span>

                    </button>


                    <!-- OTHERS -->

                    <button class="czDetailsType"
                            id="czDetailsOthers"
                            data-type="Others"
                            aria-pressed="false"
                            type="button">

                        <i class="fa-solid fa-tag"
                           id="czDetailsOthersIcon"></i>

                        <span id="czDetailsOthersText">

                            Others

                        </span>

                    </button>

                </div>


                <!-- AUTO DETECTED CITY -->

                <div class="czDetailsReadonly"
                     id="czDetailsCityBox">

                    <span class="czDetailsReadonlyLabel"
                          id="czDetailsCityLabel">

                        City Name

                    </span>

                    <span class="czDetailsReadonlyValue"
                          id="czDetailsCityValue">

                    </span>

                </div>


                <!-- AUTO DETECTED FULL ADDRESS -->

                <div class="czDetailsReadonly"
                     id="czDetailsAddressBox">

                    <span class="czDetailsReadonlyLabel"
                          id="czDetailsAddressLabel">

                        Full Address

                    </span>

                    <span class="czDetailsReadonlyValue"
                          id="czDetailsAddressValue">

                    </span>

                </div>


                <!-- HOUSE / FLOOR NUMBER -->

                <div class="czDetailsField"
                     id="czDetailsHouseField">

                    <input id="czDetailsHouse"
                           type="text"
                           placeholder=" "
                           maxlength="100">

                    <label for="czDetailsHouse"
                           id="czDetailsHouseLabel">

                        House / Floor Number

                    </label>

                </div>


                <!-- BUILDING / STREET -->

                <div class="czDetailsField"
                     id="czDetailsStreetField">

                    <input id="czDetailsStreet"
                           type="text"
                           placeholder=" "
                           maxlength="150">

                    <label for="czDetailsStreet"
                           id="czDetailsStreetLabel">

                        Building / Street

                    </label>

                </div>


                <!-- SAVE ADDRESS AS -->

                <div class="czDetailsField"
                     id="czDetailsSaveAsField">

                    <input id="czDetailsSaveAs"
                           type="text"
                           placeholder=" "
                           maxlength="50">

                    <label for="czDetailsSaveAs"
                           id="czDetailsSaveAsLabel">

                        Save Address As

                    </label>

                </div>

            </div>

        </main>


        <!-- FIXED BOTTOM SAVE BUTTON -->

        <footer id="czDetailsFooter">

            <p id="czDetailsError"
               role="alert"></p>

            <button id="czDetailsSave"
                    type="button">

                Save Address

            </button>

        </footer>

        `;

        document.body.appendChild(page);


        /* =========================================
           SCROLL GESTURE FIX
        ========================================= */

        const detailsScroll = $("czDetailsContent");

        [

            "touchstart",
            "touchmove",
            "touchend",
            "touchcancel",
            "wheel"

        ].forEach(eventName => {

            detailsScroll.addEventListener(

                eventName,

                function (event) {

                    event.stopPropagation();

                },

                {

                    passive: true

                }

            );

        });


        /* =========================================
           BACK BUTTON
        ========================================= */

        $("czDetailsBack").addEventListener(

            "click",

            close

        );


        /* =========================================
           ADDRESS TYPE SELECTION
        ========================================= */

        $("czDetailsTypes")
            .querySelectorAll(".czDetailsType")
            .forEach(button => {

                button.addEventListener(

                    "click",

                    function () {

                        setAddressType(

                            button.dataset.type

                        );

                    }

                );

            });


        /* =========================================
           MOBILE NUMBER - ONLY 10 DIGITS
        ========================================= */

        $("czDetailsMobile").addEventListener(

            "input",

            function () {

                this.value = this.value

                    .replace(/[^0-9]/g, "")

                    .slice(0, 10);

            }

        );


        /* =========================================
           INPUT VALIDATION RESET
        ========================================= */

        page.querySelectorAll("input")
            .forEach(input => {

                input.addEventListener(

                    "input",

                    function () {

                        this.closest(".czDetailsField")
                            ?.classList.remove("error");

                        hideError();

                    }

                );

            });


        /* =========================================
           FOCUSED INPUT SCROLL FIX
        ========================================= */

        detailsScroll.addEventListener(

            "focusin",

            function (event) {

                const field = event.target;

                if (!field.matches("input, textarea")) {

                    return;

                }

                clearTimeout(focusTimer);

                focusTimer = setTimeout(

                    function () {

                        if (

                            document.activeElement !== field ||

                            !page.classList.contains("open")

                        ) return;

                        updateViewport();

                        keepInputVisible(field);

                    },

                    350

                );

            }

        );


        /* =========================================
           SAVE ADDRESS BUTTON
        ========================================= */

        $("czDetailsSave").addEventListener(

            "click",

            saveAddress

        );


        /* =========================================
           CONNECT MAP CONFIRM DETAILS BUTTON
        ========================================= */

        document.addEventListener(

            "cz:address-confirmed",

            function (event) {

                if (!event.detail) return;

                open(event.detail);

                const mapNotice =

                    $("czAddMapNotice");

                if (mapNotice) {

                    requestAnimationFrame(() => {

                        mapNotice.hidden = true;

                    });

                }

            }

        );


        /* =========================================
           MOBILE KEYBOARD VIEWPORT EVENTS
        ========================================= */

        if (window.visualViewport) {

            window.visualViewport.addEventListener(

                "resize",

                updateViewport

            );

            window.visualViewport.addEventListener(

                "scroll",

                updateViewport

            );

        }

        window.addEventListener(

            "resize",

            updateViewport

        );


        /* =========================================
           GLOBAL FUNCTIONS
        ========================================= */

        window.czOpenAddressDetails = open;

        window.czCloseAddressDetails = close;

    }


    /* =========================================
       KEEP FOCUSED INPUT VISIBLE
    ========================================= */

    function keepInputVisible(field) {

        const scroll = $("czDetailsContent");

        if (!scroll || !field) return;

        const fieldRect =

            field.getBoundingClientRect();

        const scrollRect =

            scroll.getBoundingClientRect();


        /* INPUT BELOW VISIBLE AREA */

        if (

            fieldRect.bottom >

            scrollRect.bottom - 16

        ) {

            scroll.scrollTop +=

                fieldRect.bottom -

                scrollRect.bottom + 24;

        }


        /* INPUT ABOVE VISIBLE AREA */

        else if (

            fieldRect.top <

            scrollRect.top + 16

        ) {

            scroll.scrollTop -=

                scrollRect.top -

                fieldRect.top + 24;

        }

    }


    /* =========================================
       ADDRESS TYPE SELECTION
    ========================================= */

    function setAddressType(type) {

        addressType = type;

        $("czDetailsTypes")
            .querySelectorAll(".czDetailsType")
            .forEach(button => {

                const isActive =

                    button.dataset.type === type;

                button.classList.toggle(

                    "active",

                    isActive

                );

                button.setAttribute(

                    "aria-pressed",

                    String(isActive)

                );

            });

    }


    /* =========================================
       OPEN ADDRESS DETAILS PAGE
    ========================================= */

    function open(location) {

        if (!location) return;

        selectedLocation = {

            ...location

        };

        const page = $("czDetailsPage");

        const city =

            location.city ||

            location.area ||

            location.district ||

            "Selected location";

        const fullAddress =

            location.address || "";


        /* UPDATE TOP HEADER */

        $("czDetailsCityTitle").textContent =

            city;

        $("czDetailsHeaderAddress").textContent =

            fullAddress;


        /* UPDATE AUTO DETECTED CITY AND ADDRESS */

        $("czDetailsCityValue").textContent =

            city;

        $("czDetailsAddressValue").textContent =

            fullAddress;


        /* RESET INPUTS */

        $("czDetailsName").value = "";

        $("czDetailsMobile").value = "";

        $("czDetailsHouse").value = "";

        $("czDetailsStreet").value = "";

        $("czDetailsSaveAs").value = "";


        /* DEFAULT HOME SELECTION */

        setAddressType("Home");

        hideError();

        page.querySelectorAll(".error")
            .forEach(field => {

                field.classList.remove("error");

            });


        /* OPEN PAGE */

        page.classList.add("open");

        page.setAttribute(

            "aria-hidden",

            "false"

        );


        /* UPDATE VIEWPORT */

        updateViewport();


        /* RESET SCROLL POSITION */

        requestAnimationFrame(() => {

            $("czDetailsContent").scrollTop = 0;

        });

    }


    /* =========================================
       CLOSE ADDRESS DETAILS PAGE
    ========================================= */

    function close() {

        const page = $("czDetailsPage");

        clearTimeout(focusTimer);

        if (page.contains(document.activeElement)) {

            document.activeElement.blur();

        }

        page.classList.remove(

            "open",

            "keyboard-open"

        );

        page.setAttribute(

            "aria-hidden",

            "true"

        );


        /* RESET VIEWPORT STYLES */

        page.style.height = "";

        page.style.maxHeight = "";

        page.style.top = "";

        hideError();

    }


    /* =========================================
       MOBILE KEYBOARD AND VIEWPORT FIX
    ========================================= */

    function updateViewport() {

        const page = $("czDetailsPage");

        if (

            !page ||

            !page.classList.contains("open")

        ) return;

        const viewport = window.visualViewport;


        /* ACTUAL VISIBLE SCREEN HEIGHT */

        const height = viewport

            ? viewport.height

            : window.innerHeight;


        /* VISIBLE SCREEN TOP POSITION */

        const top = viewport

            ? viewport.offsetTop

            : 0;


        /* UPDATE PAGE HEIGHT */

        page.style.height = height + "px";

        page.style.maxHeight = height + "px";

        page.style.top = top + "px";


        /* DETECT KEYBOARD */

        const keyboardOpen =

            window.innerHeight - height > 100;

        page.classList.toggle(

            "keyboard-open",

            keyboardOpen

        );

    }


    /* =========================================
       ERROR MESSAGE
    ========================================= */

    function showError(message, inputId) {

        const error = $("czDetailsError");

        error.textContent = message;

        error.style.display = "block";

        if (inputId) {

            const input = $(inputId);

            input.closest(".czDetailsField")
                ?.classList.add("error");

            input.focus({

                preventScroll: true

            });

            keepInputVisible(input);

        }

    }


    /* HIDE ERROR MESSAGE */

    function hideError() {

        $("czDetailsError").textContent = "";

        $("czDetailsError").style.display = "none";

    }


    /* =========================================
       SAVE ADDRESS VALIDATION
    ========================================= */

    function saveAddress() {

        hideError();

        if (!selectedLocation) {

            showError(

                "Please select your location."

            );

            return;

        }


        /* GET INPUT VALUES */

        const receiverName =

            $("czDetailsName").value.trim();

        const receiverMobile =

            $("czDetailsMobile").value.trim();

        const houseNumber =

            $("czDetailsHouse").value.trim();

        const buildingStreet =

            $("czDetailsStreet").value.trim();

        const saveAs =

            $("czDetailsSaveAs").value.trim();


        /* RECEIVER NAME VALIDATION */

        if (!receiverName) {

            showError(

                "Please enter receiver name.",

                "czDetailsName"

            );

            return;

        }


        /* MOBILE NUMBER VALIDATION */

        if (!/^[6-9][0-9]{9}$/.test(receiverMobile)) {

            showError(

                "Please enter a valid mobile number.",

                "czDetailsMobile"

            );

            return;

        }


        /* HOUSE NUMBER VALIDATION */

        if (!houseNumber) {

            showError(

                "Please enter house or floor number.",

                "czDetailsHouse"

            );

            return;

        }


        /* BUILDING / STREET VALIDATION */

        if (!buildingStreet) {

            showError(

                "Please enter building or street name.",

                "czDetailsStreet"

            );

            return;

        }


        /* =====================================
           FINAL ADDRESS OBJECT
        ===================================== */

        const addressData = {

            ...selectedLocation,

            id: window.crypto?.randomUUID?.() ||

                Date.now().toString(),

            receiverName: receiverName,

            receiverMobile: receiverMobile,

            addressType: addressType,

            houseNumber: houseNumber,

            buildingStreet: buildingStreet,

            saveAs: saveAs || addressType,

            createdAt: new Date().toISOString()

        };


        /* =====================================
           SAVE ADDRESS LOCALLY
        ===================================== */

        try {

            const storageKey = "czSavedAddresses";

            let addresses = JSON.parse(

                localStorage.getItem(storageKey) ||

                "[]"

            );

            if (!Array.isArray(addresses)) {

                addresses = [];

            }


            /* ADD NEW ADDRESS */

            addresses.push(addressData);


            /* SAVE ALL ADDRESSES */

            localStorage.setItem(

                storageKey,

                JSON.stringify(addresses)

            );


            /* SAVE CURRENT SELECTED ADDRESS */

            localStorage.setItem(

                "czSelectedAddress",

                JSON.stringify(addressData)

            );

        } catch (error) {

            showError(

                "Unable to save address. Please try again."

            );

            return;

        }


        /* =====================================
           EXPOSE SAVED ADDRESS
        ===================================== */

        window.czSavedAddress = addressData;


        /* DISPATCH SAVED ADDRESS EVENT */

        document.dispatchEvent(

            new CustomEvent(

                "cz:address-saved",

                {

                    detail: addressData

                }

            )

        );


        /* =====================================
           UPDATE HOME PAGE ADDRESS
        ===================================== */

        const homeType = $("czAddressType");

        const homeAddress = $("czAddressText");

        if (homeType) {

            homeType.textContent =

                addressData.saveAs + " -";

        }

        if (homeAddress) {

            homeAddress.textContent =

                [

                    addressData.area ||

                    addressData.buildingStreet,

                    addressData.city

                ]

                .filter(Boolean)

                .join(", ");

        }


        /* =====================================
           CLOSE ALL ADDRESS PAGES
        ===================================== */

        close();


        /* CLOSE MAP PAGE */

        if (

            typeof window.czCloseAddAddress ===

            "function"

        ) {

            window.czCloseAddAddress();

        }


        /* CLOSE SEARCH LOCATION PAGE */

        if (

            typeof window.czCloseLocationPage ===

            "function"

        ) {

            window.czCloseLocationPage();

        }

    }


    /* =========================================
       INITIALIZE ADDRESS DETAILS PAGE
    ========================================= */

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            init,

            {

                once: true

            }

        );

    } else {

        init();

    }

})();
