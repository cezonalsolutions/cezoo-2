
(function () {

    "use strict";

    const MIN_ZOOM = 18;
    const $ = id => document.getElementById(id);

    let directSelection = false;
    let map;
    let geocoder;
    let selected = null;
    let version = 0;
    let active = false;
    let session = 0;
    let searchVersion = 0;
    let timer;
    let places;
    let token;


    /* =========================================
       INITIALIZE ADD ADDRESS PAGE
    ========================================= */

    function init() {

        if ($("czAddAddressPage")) return;

        const style = document.createElement("style");

        style.id = "czAddAddressStyles";

        style.textContent = `
        #czAddressType:empty { display: none !important; }


        #czAddAddressPage {
            position: fixed;
            inset: 0;
            width: 100%;
            height: 100dvh;

            background: #ffffff;
            z-index: 100000;

            display: none;
            flex-direction: column;

            font-family: 'Plus Jakarta Sans', sans-serif;
            color: #141419;

            overflow: hidden;
            -webkit-tap-highlight-color: transparent;
        }

        #czAddAddressPage.open {
            display: flex;
        }

        #czAddAddressPage * {
            box-sizing: border-box;
        }

        #czAddAddressPage [hidden] {
            display: none !important;
        }

        #czAddAddressPage button {
            font-family: inherit;
            cursor: pointer;
            box-shadow: none;
            -webkit-tap-highlight-color: transparent;
        }


        /* TOP HEADER */

        #czAddHeader {
            display: flex;
            align-items: center;
            gap: 14px;

            padding: 38px 16px 16px;
            flex-shrink: 0;
        }

        #czAddBack {
            width: 30px;
            height: 32px;

            border: none;
            outline: none;
            background: transparent;

            font-size: 19px;
            color: #141419;

            padding: 0;
        }

        #czAddTitle {
            font-size: 16px;
            font-weight: 500;
            color: #45454d;

            margin: 0;
            letter-spacing: -0.3px;
        }


        /* SEARCH BAR */

        #czAddSearchWrap {
            position: relative;
            padding: 6px 14px 12px;

            z-index: 4;
            background: #ffffff;
            flex-shrink: 0;
        }

        #czAddSearchBox {
            width: 100%;
            height: 50px;

            border: 1px solid #e5e5e5;
            border-radius: 12px;

            display: flex;
            align-items: center;
            gap: 12px;

            padding: 0 15px;

            box-shadow: 0 3px 12px rgba(0,0,0,.04);
        }

        #czAddSearchBox svg {
            width: 21px;
            height: 21px;

            fill: none;
            stroke: #9296a0;
            stroke-width: 1.6;
            stroke-linecap: round;

            flex-shrink: 0;
        }

        #czAddSearch {
            flex: 1;
            width: 100%;
            min-width: 0;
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

        #czAddSearch::placeholder {
            color: #9296a0;
            opacity: 1;
        }


        /* SEARCH RESULTS */

        #czAddResults {
            position: absolute;
            top: 100%;
            left: 14px;
            right: 14px;

            background: #ffffff;
            border-radius: 12px;

            box-shadow: 0 6px 24px rgba(0,0,0,.12);

            max-height: 35dvh;
            overflow: auto;
        }

        #czAddResults button {
            display: block;
            width: 100%;

            text-align: left;
            background: #ffffff;

            border: none;
            border-bottom: 1px solid #eeeeee;

            padding: 14px;

            font-size: 13px;
            font-weight: 500;
            color: #141419;
        }


        /* GOOGLE MAP */

        #czAddMapWrap {
            position: relative;

            flex: 1;
            min-height: 0;

            overflow: hidden;
            background: #e8eddf;
        }

        #czAddMap {
            position: absolute;
            inset: 0;
        }


        /* SMALL CENTER LOCATION PIN */

        #czAddPin {
            position: absolute;

            left: 50%;
            top: 50%;

            width: 30px;
            height: 40px;

            transform: translate(-50%, -100%);

            pointer-events: none;
            z-index: 2;
        }

        #czAddPin svg {
            position: relative;

            width: 100%;
            height: 100%;

            z-index: 2;
            display: block;
        }


        /* SMALL RIPPLE WAVES */

        .czAddWave {
            position: absolute;

            left: 50%;
            bottom: -4px;

            width: 28px;
            height: 11px;

            border: 1.5px solid #16a34a;
            border-radius: 50%;

            animation: czAddRipple 1.8s infinite;

            transform: translateX(-50%) scale(.25);
        }

        .czAddWave:nth-child(2) {
            animation-delay: .9s;
        }

        @keyframes czAddRipple {

            0% {
                transform: translateX(-50%) scale(.25);
                opacity: .8;
            }

            100% {
                transform: translateX(-50%) scale(1.5);
                opacity: 0;
            }

        }


        /* MAP STATUS MESSAGE */

        #czAddMapNotice {
            position: absolute;

            top: 12px;
            left: 12px;
            right: 12px;

            background: #ffffff;
            border-radius: 10px;

            padding: 10px;

            font-size: 12px;
            font-weight: 500;

            z-index: 3;
            text-align: center;
        }


        /* BOTTOM ADDRESS PANEL */

        #czAddPanel {
            flex-shrink: 0;

            background: #ffffff;

            padding: 16px 14px
                calc(14px + env(safe-area-inset-bottom, 0px));

            border-radius: 18px 18px 0 0;

            position: relative;
            z-index: 3;

            box-shadow: 0 -3px 16px rgba(0,0,0,.05);
        }


        /* ZOOM MESSAGE */

        #czAddZoomRow {
            display: flex;
            align-items: center;
            gap: 10px;

            min-height: 70px;
            margin-bottom: 12px;
        }

        #czAddZoomCopy {
            flex: 1;
            min-width: 0;
        }

        #czAddZoomCopy strong {
            font-size: 15px;
            font-weight: 600;
            letter-spacing: -0.3px;
        }

        #czAddZoomCopy p {
            font-size: 12px;
            font-weight: 400;

            color: #777777;

            margin: 5px 0;
        }


        /* SMALL CIRCULAR CARTOON MAP */

        #czAddCartoon {
            width: 60px;
            height: 60px;

            border: none;
            outline: none;
            background: transparent;

            padding: 0;
            margin: 0;

            flex-shrink: 0;
        }

        #czAddCartoon svg {
            width: 100%;
            height: 100%;

            display: block;
        }


        /* CARTOON MAP LEFT TO RIGHT MOVEMENT */

        #czAddCartoonRoads {
            animation: czAddRoadMove
                4s ease-in-out infinite alternate;
        }

        @keyframes czAddRoadMove {

            from {
                transform: translateX(-12px);
            }

            to {
                transform: translateX(12px);
            }

        }


        /* CARTOON PIN RIPPLE WAVES */

        .czAddCartoonWave {
            transform-origin: 40px 54px;

            animation: czAddCartoonRipple
                1.8s infinite;
        }

        #czAddCartoonWaveTwo {
            animation-delay: .9s;
        }

        @keyframes czAddCartoonRipple {

            from {
                transform: scale(.3);
                opacity: .8;
            }

            to {
                transform: scale(1.8);
                opacity: 0;
            }

        }


        /* DETECTED ADDRESS */

        #czAddAddressRow {
            min-height: 70px;
            margin-bottom: 12px;
        }


        /* YOUR ADDRESS LABEL */

        #czAddLabel {
            font-size: 12px;
            font-weight: 550;

            color: #777777;

            margin: 0 0 7px;
        }


        /* MAIN STREET ADDRESS */

        #czAddAddressMain {
            font-size: 15px;
            font-weight: 550;

            letter-spacing: -0.3px;
            line-height: 1.5;

            color: #141419;

            margin: 0 0 5px;

            overflow-wrap: anywhere;
        }


        /* SECONDARY ADDRESS */

        #czAddAddressSub {
            font-size: 12px;
            font-weight: 400;
            line-height: 1.5;

            color: #777777;

            margin: 0;

            overflow-wrap: anywhere;
        }


        /* ADDRESS SHIMMER */

        .czAddSkeleton {
            height: 13px;

            border-radius: 5px;

            background: linear-gradient(
                90deg,
                #eeeeee 25%,
                #fafafa 50%,
                #eeeeee 75%
            );

            background-size: 200% 100%;

            animation: czAddShimmer
                1.1s linear infinite;

            margin: 8px 0;
        }

        @keyframes czAddShimmer {

            to {
                background-position: -200% 0;
            }

        }


        /* CONFIRM DETAILS BUTTON */

        #czAddConfirm {
            width: 100%;
            height: 50px;

            border: none;
            outline: none;
            border-radius: 12px;

            background: #16a34a;
            color: #ffffff;

            font-size: 15px;
            font-weight: 700;
        }

        #czAddConfirm:disabled {
            background: #e9e9e9;
            color: #a0a0a0;

            cursor: default;
        }


        /* REDUCED MOTION */

        @media (prefers-reduced-motion: reduce) {

            #czAddAddressPage * {
                animation: none !important;
            }

        }

        `;

        document.head.appendChild(style);


        /* =========================================
           ADD ADDRESS PAGE HTML
        ========================================= */

        const page = document.createElement("section");

        page.id = "czAddAddressPage";

        page.setAttribute("aria-hidden", "true");

        page.innerHTML = `

        <!-- TOP HEADER -->

        <header id="czAddHeader">

            <button id="czAddBack"
                    type="button"
                    aria-label="Go back">

                <i class="fa-solid fa-arrow-left"
                   id="czAddBackIcon"></i>

            </button>

            <h2 id="czAddTitle">
                Select delivery location
            </h2>

        </header>


        <!-- SEARCH BAR -->

        <div id="czAddSearchWrap">

            <div id="czAddSearchBox">

                <svg id="czAddSearchIcon"
                     viewBox="0 0 24 24">

                    <circle cx="10"
                            cy="10"
                            r="7.5"/>

                    <path d="M15.5 15.5L22 22"/>

                </svg>

                <input id="czAddSearch"
                       type="search"
                       placeholder="Search for your location"
                       aria-label="Search for your location"
                       autocomplete="off"
                       spellcheck="false">

            </div>

            <div id="czAddResults" hidden></div>

        </div>


        <!-- GOOGLE MAP -->

        <div id="czAddMapWrap">

            <div id="czAddMap"></div>


            <!-- SMALL FIXED LOCATION PIN -->

            <div id="czAddPin" aria-hidden="true">

                <span class="czAddWave"
                      id="czAddWaveOne"></span>

                <span class="czAddWave"
                      id="czAddWaveTwo"></span>

                <svg id="czAddPinIcon"
                     viewBox="0 0 48 64">

                    <path
                        d="M24 63
                           C17 49 3 35 3 23
                           a21 21 0 1 1 42 0
                           C45 35 31 49 24 63Z"

                        fill="#16a34a"
                        stroke="white"
                        stroke-width="2"/>

                    <circle cx="24"
                            cy="23"
                            r="8"
                            fill="white"/>

                </svg>

            </div>


            <!-- MAP STATUS -->

            <div id="czAddMapNotice"
                 role="status"
                 hidden>
            </div>

        </div>


        <!-- BOTTOM PANEL -->

        <div id="czAddPanel">


            <!-- ZOOM MESSAGE -->

            <div id="czAddZoomRow">

                <div id="czAddZoomCopy">

                    <strong id="czAddZoomTitle">
                        Zoom in to select location
                    </strong>

                    <p id="czAddZoomSubtitle">
                        Zoom closer to pinpoint your address
                    </p>

                </div>


                <!-- SMALL ANIMATED CARTOON MAP -->

                <button id="czAddCartoon"
                        type="button"
                        aria-label="Zoom in">

                    <svg viewBox="0 0 80 80">

                        <defs>

                            <clipPath id="czAddCartoonClip">

                                <circle cx="40"
                                        cy="40"
                                        r="38"/>

                            </clipPath>

                        </defs>


                        <g clip-path="url(#czAddCartoonClip)">

                            <rect width="80"
                                  height="80"
                                  fill="#e5efdb"/>


                            <!-- MOVING MAP BACKGROUND -->

                            <g id="czAddCartoonRoads">

                                <rect x="-20"
                                      y="8"
                                      width="35"
                                      height="22"
                                      rx="4"
                                      fill="#c2ddb3"/>

                                <rect x="48"
                                      y="48"
                                      width="42"
                                      height="30"
                                      rx="4"
                                      fill="#c2ddb3"/>

                                <path
                                    d="M-30 60L110 10
                                       M0 -20L65 100
                                       M-20 15L110 65"

                                    stroke="#c9d2c3"
                                    stroke-width="10"
                                    fill="none"/>

                                <path
                                    d="M-30 60L110 10
                                       M0 -20L65 100
                                       M-20 15L110 65"

                                    stroke="white"
                                    stroke-width="7"
                                    fill="none"/>

                            </g>


                            <!-- ANIMATED RIPPLE WAVES -->

                            <ellipse
                                id="czAddCartoonWaveOne"
                                class="czAddCartoonWave"
                                cx="40"
                                cy="54"
                                rx="13"
                                ry="5"
                                fill="none"
                                stroke="#16a34a"/>

                            <ellipse
                                id="czAddCartoonWaveTwo"
                                class="czAddCartoonWave"
                                cx="40"
                                cy="54"
                                rx="13"
                                ry="5"
                                fill="none"
                                stroke="#16a34a"/>

                            <ellipse cx="40"
                                     cy="54"
                                     rx="9"
                                     ry="4"
                                     fill="#16a34a"
                                     opacity=".2"/>


                            <!-- SMALL FIXED CARTOON PIN -->

                            <path
                                d="M40 54
                                   C35 46 29 40 29 34
                                   a11 11 0 1 1 22 0
                                   C51 40 45 46 40 54Z"

                                fill="#16a34a"
                                stroke="white"
                                stroke-width="1.5"/>

                            <circle cx="40"
                                    cy="34"
                                    r="4"
                                    fill="white"/>

                        </g>


                        <circle cx="40"
                                cy="40"
                                r="38"
                                fill="none"
                                stroke="#dce7d5"/>

                    </svg>

                </button>

            </div>


            <!-- DETECTED ADDRESS -->

            <div id="czAddAddressRow" hidden>

                <p id="czAddLabel">
                    Your address
                </p>


                <!-- ADDRESS SHIMMER -->

                <div id="czAddShimmer" hidden>

                    <div class="czAddSkeleton"
                         id="czAddSkeletonOne"
                         style="width:65%">
                    </div>

                    <div class="czAddSkeleton"
                         id="czAddSkeletonTwo"
                         style="width:90%">
                    </div>

                </div>


                <!-- ACTUAL ADDRESS -->

                <div id="czAddAddressText">

                    <p id="czAddAddressMain"></p>

                    <p id="czAddAddressSub"></p>

                </div>

            </div>


            <!-- CONFIRM BUTTON -->

            <button id="czAddConfirm"
                    type="button"
                    disabled>

                Confirm details

            </button>

        </div>

        `;

        document.body.appendChild(page);


        /* =========================================
           BUTTON EVENTS
        ========================================= */

        $("czAddBack").onclick = close;


        /* CARTOON MAP TAP TO ZOOM */

        $("czAddCartoon").onclick = function () {

            if (!map) return;

            map.setZoom(

                Math.max(

                    MIN_ZOOM,

                    map.getZoom() + 1

                )

            );

        };


        /* LOCATION SEARCH */

        $("czAddSearch").addEventListener(

            "input",

            search

        );


        /* CONFIRM SELECTED LOCATION */

        $("czAddConfirm").onclick = function () {

            if (!selected) return;
            if (directSelection) {
                const location = {...selected, source:"search"};
                try {
                    localStorage.setItem("czSelectedAddress", JSON.stringify(location));
                    localStorage.setItem("cezooUserLat", String(location.lat));
                    localStorage.setItem("cezooUserLon", String(location.lng));
                } catch (error) { notice("Unable to save location. Please try again."); return; }
                window.czPendingAddress = location;
                const type = $("czAddressType"), text = $("czAddressText");
                if (type) type.textContent = "";
                if (text) text.textContent = unique([location.area || location.street, location.city]).join(", ") || location.address;
                close();
                window.czCloseLocationPage?.();
                document.dispatchEvent(new CustomEvent("cz:location-selected", {detail:location}));
                return;
            }

            window.czPendingAddress = {

                ...selected

            };

            page.dispatchEvent(

                new CustomEvent(

                    "cz:address-confirmed",

                    {

                        bubbles: true,

                        detail: {

                            ...selected

                        }

                    }

                )

            );

            notice(

                "Location selected. Address details form will be connected next."

            );

        };


        /* CONNECT EXISTING ADD NEW ADDRESS BUTTON */

        document.addEventListener(

            "click",

            function (e) {

                if (

                    e.target.closest("#czLocAddAddressBtn")

                ) {

                    open();

                }

            }

        );


        /* GLOBAL FUNCTIONS */

        window.czOpenAddAddress = open;

        window.czCloseAddAddress = close;

    }


    /* =========================================
       MAP STATUS MESSAGE
    ========================================= */

    function notice(text) {

        $("czAddMapNotice").textContent = text;

        $("czAddMapNotice").hidden = !text;

    }


    /* =========================================
       INVALIDATE PREVIOUS ADDRESS
    ========================================= */

    function invalidate() {

        version++;

        selected = null;

        $("czAddConfirm").disabled = true;

    }


    /* =========================================
       MAP MOVEMENT AND ZOOM CHECK
    ========================================= */

    function updateMoving() {

        if (!active || !map) return;

        invalidate();

        const closeEnough =

            map.getZoom() >= MIN_ZOOM;


        /* ZOOM MESSAGE */

        $("czAddZoomRow").hidden =

            closeEnough;


        /* ADDRESS SECTION */

        $("czAddAddressRow").hidden =

            !closeEnough;


        /* SHOW SHIMMER */

        $("czAddShimmer").hidden =

            !closeEnough;


        /* HIDE PREVIOUS ADDRESS */

        $("czAddAddressText").hidden =

            closeEnough;

    }


    /* =========================================
       ADDRESS FORMATTING HELPERS
    ========================================= */

    function unique(values) {

        const seen = new Set();

        return values.filter(value => {

            if (!value) return false;

            const key = value.trim().toLowerCase();

            if (seen.has(key)) return false;

            seen.add(key);

            return true;

        });

    }


    /* REMOVE GOOGLE PLUS CODES */

    function cleanAddress(text) {

        return String(text || "")

            .replace(

                /\b[23456789CFGHJMPQRVWX]{4,8}\+[23456789CFGHJMPQRVWX]{2,3}\b/gi,

                ""

            )

            .split(",")

            .map(value => value.trim())

            .filter(Boolean)

            .join(", ");

    }


    /* =========================================
       GOOGLE REVERSE GEOCODING
       STREET / ROAD / LOCALITY DETECTION
    ========================================= */

    async function resolveAddress() {

        if (!active || !map) return;

        updateMoving();

        if (map.getZoom() < MIN_ZOOM) return;

        const id = version;

        const center = map.getCenter();

        if (!center) return;

        const point = center.toJSON();

        try {

            const response = await geocoder.geocode({

                location: point

            });


            /* IGNORE OLD REQUESTS */

            if (!active || id !== version) return;

            const results = response.results || [];

            if (!results.length) {

                throw new Error("No address");

            }


            /* PREFER DETAILED STREET ADDRESS */

            const result =

                results.find(r =>

                    r.types.includes("street_address")

                ) ||

                results.find(r =>

                    r.types.includes("premise")

                ) ||

                results.find(r =>

                    r.types.includes("route")

                ) ||

                results.find(r =>

                    !r.types.includes("plus_code")

                ) ||

                results[0];


            /* EXTRACT ADDRESS COMPONENTS */

            function getComponent(type) {

                const component =

                    (result.address_components || [])

                        .find(c =>

                            c.types.includes(type)

                        );

                return component

                    ? cleanAddress(component.long_name)

                    : "";

            }


            /* STREET NAME */

            const street =

                getComponent("route");


            /* HOUSE NUMBER */

            const houseNumber =

                getComponent("street_number");


            /* BUILDING NAME */

            const building =

                getComponent("premise");


            /* LOCALITY / AREA */

            const area =

                getComponent("sublocality_level_2") ||

                getComponent("sublocality_level_1") ||

                getComponent("sublocality") ||

                getComponent("neighborhood");


            /* CITY */

            const city =

                getComponent("locality") ||

                getComponent("administrative_area_level_3");


            /* DISTRICT */

            const district =

                getComponent("administrative_area_level_2");


            /* STATE */

            const state =

                getComponent("administrative_area_level_1");


            /* PINCODE */

            const pincode =

                getComponent("postal_code");


            /* COUNTRY */

            const country =

                getComponent("country");


            /* STREET ADDRESS */

            const streetAddress = street

                ? [houseNumber, street]

                    .filter(Boolean)

                    .join(" ")

                : "";


            /* MAIN ADDRESS COMPONENTS */

            const mainParts = unique([

                streetAddress || building || area,

                city

            ]);


            /* MAIN ADDRESS */

            const main =

                mainParts.join(", ") ||

                district ||

                state ||

                "Selected location";


            /* SECONDARY ADDRESS */

            const sub = unique([

                area,

                district,

                [state, pincode]

                    .filter(Boolean)

                    .join(" "),

                country

            ])

            .filter(value =>

                !mainParts.some(part =>

                    part.toLowerCase() ===

                    value.toLowerCase()

                )

            )

            .join(", ");


            /* CLEAN FULL ADDRESS */

            const fullAddress =

                cleanAddress(

                    result.formatted_address

                );


            /* VALIDATE ADDRESS */

            if (!fullAddress && !street && !area && !city) {

                throw new Error("Address unavailable");

            }


            /* STORE SELECTED LOCATION */

            selected = {

                lat: point.lat,

                lng: point.lng,

                address: fullAddress || [main, sub]

                    .filter(Boolean)

                    .join(", "),

                street: street,

                houseNumber: houseNumber,

                building: building,

                area: area,

                city: city,

                district: district,

                state: state,

                pincode: pincode,

                country: country,

                placeId: result.place_id

            };


            /* UPDATE MAIN ADDRESS */

            $("czAddAddressMain").textContent =

                main;


            /* UPDATE SECONDARY ADDRESS */

            $("czAddAddressSub").textContent =

                sub || (

                    fullAddress !== main

                        ? fullAddress

                        : ""

                );


            /* HIDE SHIMMER */

            $("czAddShimmer").hidden = true;


            /* SHOW ACTUAL ADDRESS */

            $("czAddAddressText").hidden = false;


            /* ENABLE CONFIRM BUTTON */

            $("czAddConfirm").disabled = false;

        } catch (error) {

            if (!active || id !== version) return;

            selected = null;

            $("czAddShimmer").hidden = true;

            $("czAddAddressText").hidden = false;

            $("czAddAddressMain").textContent =

                "Address not found";

            $("czAddAddressSub").textContent =

                "Move the map slightly and try again.";

            $("czAddConfirm").disabled = true;

        }

    }


    /* =========================================
       OPEN ADD ADDRESS PAGE
    ========================================= */

    async function open(initialLocation = null) {

        if (active) return;

        active = true;
        directSelection = initialLocation?.source === "search";
        const hasLocation = Number.isFinite(initialLocation?.lat) && Number.isFinite(initialLocation?.lng);
        const center = hasLocation ? {lat:initialLocation.lat,lng:initialLocation.lng} : {lat:16.754,lng:81.681};
        const zoom = hasLocation ? 19 : 15;
        invalidate();
        $("czAddConfirm").textContent = directSelection ? "Confirm location" : "Confirm details";
        $("czAddSearch").value = hasLocation ? (initialLocation.address || "") : "";
        const currentSession = ++session;

        $("czAddAddressPage")

            .classList.add("open");

        $("czAddAddressPage")

            .setAttribute("aria-hidden", "false");

        $("czLocSearchInput")?.blur();

        notice("Loading map...");

        try {


            /* WAIT FOR EXISTING GOOGLE MAPS API */

            for (

                let i = 0;

                i < 100 &&

                !window.google?.maps?.importLibrary;

                i++

            ) {

                await new Promise(

                    resolve => setTimeout(resolve, 100)

                );

            }


            if (

                !active ||

                currentSession !== session

            ) return;


            if (!window.google?.maps?.importLibrary) {

                throw new Error("Maps unavailable");

            }


            /* IMPORT GOOGLE MAP LIBRARIES */

            const [

                { Map },

                { Geocoder }

            ] = await Promise.all([

                google.maps.importLibrary("maps"),

                google.maps.importLibrary("geocoding")

            ]);


            if (

                !active ||

                currentSession !== session

            ) return;


            /* INITIALIZE GOOGLE MAP */

            if (!map) {

                geocoder = new Geocoder();


                map = new Map(

                    $("czAddMap"),

                    {

                        center: center,
                        zoom: zoom,

                        minZoom: 3,

                        maxZoom: 21,

                        gestureHandling: "greedy",

                        disableDefaultUI: true,

                        zoomControl: false,

                        streetViewControl: false,

                        fullscreenControl: false,

                        mapTypeControl: false,

                        clickableIcons: false,

                        keyboardShortcuts: true

                    }

                );


                /* MAP CENTER CHANGED */

                map.addListener(

                    "center_changed",

                    updateMoving

                );


                /* MAP ZOOM CHANGED */

                map.addListener(

                    "zoom_changed",

                    updateMoving

                );


                /* MAP DRAG START */

                map.addListener(

                    "dragstart",

                    updateMoving

                );


                /* MAP MOVEMENT STOPPED */

                map.addListener(

                    "idle",

                    resolveAddress

                );

                updateMoving();

            } else {

                google.maps.event.trigger(

                    map,

                    "resize"

                );

                if (hasLocation) { map.setCenter(center); map.setZoom(zoom); }
                resolveAddress();

            }

            notice("");

        } catch (error) {

            if (

                active &&

                currentSession === session

            ) {

                notice(

                    "Unable to load Google Maps. Check internet and API settings."

                );

            }

        }

    }


    /* =========================================
       CLOSE ADD ADDRESS PAGE
    ========================================= */

    function close() {

        active = false;
        directSelection = false;

        session++;

        invalidate();

        searchVersion++;

        clearTimeout(timer);

        $("czAddSearch").blur();

        $("czAddSearch").value = "";

        $("czAddResults").hidden = true;

        token = null;

        $("czAddAddressPage")

            .classList.remove("open");

        $("czAddAddressPage")

            .setAttribute("aria-hidden", "true");

    }


    /* =========================================
       GOOGLE PLACES LOCATION SEARCH
    ========================================= */

    function search() {

        clearTimeout(timer);

        const id = ++searchVersion;

        const query =

            $("czAddSearch").value.trim();

        $("czAddResults").hidden = true;

        if (query.length < 3 || !map) return;


        /* SEARCH DEBOUNCE */

        timer = setTimeout(async function () {

            try {

                places = places ||

                    await google.maps.importLibrary(

                        "places"

                    );


                if (

                    !active ||

                    id !== searchVersion

                ) return;


                token = token ||

                    new places.AutocompleteSessionToken();


                /* FETCH GOOGLE PLACES SUGGESTIONS */

                const { suggestions } =

                    await places.AutocompleteSuggestion

                        .fetchAutocompleteSuggestions({

                            input: query,

                            sessionToken: token,

                            includedRegionCodes: ["in"],

                            locationBias: {

                                center: map

                                    .getCenter()

                                    .toJSON(),

                                radius: 50000

                            }

                        });


                if (

                    !active ||

                    id !== searchVersion

                ) return;


                const box = $("czAddResults");

                box.replaceChildren();


                /* DISPLAY SEARCH RESULTS */

                for (const item of suggestions) {

                    const prediction =

                        item.placePrediction;

                    if (!prediction) continue;

                    const button =

                        document.createElement("button");

                    button.type = "button";

                    button.textContent =

                        prediction.text.toString();


                    /* SELECT SEARCH RESULT */

                    button.onclick = async function () {

                        const currentSession = session;

                        const pick = ++searchVersion;

                        box.hidden = true;

                        $("czAddSearch").blur();

                        invalidate();

                        notice("Finding location...");

                        try {

                            const place =

                                prediction.toPlace();

                            token = null;

                            await place.fetchFields({

                                fields: [

                                    "location",

                                    "formattedAddress"

                                ]

                            });


                            if (

                                !active ||

                                currentSession !== session ||

                                pick !== searchVersion

                            ) return;


                            if (!place.location) {

                                throw new Error(

                                    "No location"

                                );

                            }


                            $("czAddSearch").value =

                                cleanAddress(

                                    place.formattedAddress ||

                                    button.textContent

                                );


                            /* MOVE MAP TO SELECTED PLACE */

                            map.setCenter(

                                place.location

                            );

                            map.setZoom(19);

                            notice("");

                            resolveAddress();

                        } catch (error) {

                            if (

                                active &&

                                currentSession === session &&

                                pick === searchVersion

                            ) {

                                notice(

                                    "Unable to select this location. Try again."

                                );

                                resolveAddress();

                            }

                        }

                    };

                    box.appendChild(button);

                }

                box.hidden = !box.children.length;

                notice("");

            } catch (error) {

                if (

                    active &&

                    id === searchVersion

                ) {

                    notice(

                        "Location search unavailable. Check Places API settings."

                    );

                }

            }

        }, 350);

    }


    /* =========================================
       INITIALIZE
    ========================================= */

    if (document.readyState === "loading") {

        document.addEventListener(

            "DOMContentLoaded",

            init,

            { once: true }

        );

    } else {

        init();

    }

})();
