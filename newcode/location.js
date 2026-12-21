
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


        #czLocationPage [hidden]{display:none!important}
        #czLocPageHeader,#czLocSearchContainer,#czLocActions{flex-shrink:0}
        #czLocResults{flex:1 1 0%;height:0;min-height:0;overflow-y:auto;touch-action:pan-y}
        .czLocResultItem,.czLocSkeletonRow{display:flex;align-items:flex-start;gap:12px;width:100%;padding:15px 16px;border:0;border-bottom:1px solid #eee;background:white;text-align:left;font-family:inherit}
        .czLocResultItem{cursor:pointer}
        .czLocResultPin{width:20px;height:22px;flex-shrink:0;fill:none;stroke:#141419;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
        .czLocResultCopy{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}
        .czLocResultName{font-size:14px;font-weight:550;color:#141419;overflow-wrap:anywhere}
        .czLocResultAddress{font-size:12px;color:#929292;line-height:1.5;overflow-wrap:anywhere}
        .czLocSkeleton{border-radius:5px;background:linear-gradient(90deg,#eee 25%,#fafafa 50%,#eee 75%);background-size:200% 100%;animation:czLocShimmer 1.2s linear infinite}
        @keyframes czLocShimmer{to{background-position:-200% 0}}
        #czLocClear{border:0;background:transparent;color:#9296a0;font-size:22px;padding:0;cursor:pointer}
        .czLocMessage{padding:24px 16px;text-align:center;font-size:13px;color:#929292}
        @media(prefers-reduced-motion:reduce){.czLocSkeleton{animation:none}}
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
                    <button id="czLocClear" type="button" aria-label="Clear search" hidden>×</button>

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



        const actions = document.getElementById("czLocActions");
        const results = document.getElementById("czLocResults");
        const clear = document.getElementById("czLocClear");
        let timer, generation = 0, library, token;
        const isOpen = () => locationPage.classList.contains("czLocPageOpen");
        const valid = id => isOpen() && id === generation;
        function shimmer(){
            results.setAttribute("aria-busy","true");
            results.innerHTML = Array.from({length:5},()=>`<div class="czLocSkeletonRow" aria-hidden="true"><div class="czLocSkeleton" style="width:20px;height:22px;flex-shrink:0"></div><div class="czLocResultCopy"><div class="czLocSkeleton" style="width:48%;height:13px"></div><div class="czLocSkeleton" style="width:88%;height:10px"></div></div></div>`).join("");
        }
        function message(text){
            results.replaceChildren(); results.setAttribute("aria-busy","false");
            const node=document.createElement("div");node.className="czLocMessage";node.textContent=text;results.append(node);
        }
        async function getLibrary(){
            for(let i=0;i<100&&!window.google?.maps?.importLibrary;i++) await new Promise(r=>setTimeout(r,100));
            if(!window.google?.maps?.importLibrary) throw Error("Google Maps unavailable");
            return library ||= await google.maps.importLibrary("places");
        }
        function render(predictions){
            results.replaceChildren();results.setAttribute("aria-busy","false");
            for(const prediction of predictions){
                const button=document.createElement("button");button.type="button";button.className="czLocResultItem";
                button.innerHTML=`<svg class="czLocResultPin" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/></svg><span class="czLocResultCopy"><span class="czLocResultName"></span><span class="czLocResultAddress"></span></span>`;
                const full=prediction.text?.toString()||"";
                button.querySelector(".czLocResultName").textContent=prediction.mainText?.toString()||full.split(",")[0];
                button.querySelector(".czLocResultAddress").textContent=prediction.secondaryText?.toString()||full.split(",").slice(1).join(",").trim();
                button.onclick=async()=>{
                    const id=++generation;clearTimeout(timer);searchInput.blur();shimmer();
                    try{
                        const place=prediction.toPlace();token=null;
                        await place.fetchFields({fields:["location","formattedAddress"]});
                        if(!valid(id))return;
                        if(!place.location||typeof window.czOpenAddAddress!=="function")throw Error("Map unavailable");
                        await window.czOpenAddAddress({lat:place.location.lat(),lng:place.location.lng(),address:place.formattedAddress||full,zoom:19,source:"search"});
                        if(valid(id))render(predictions);
                    }catch(e){if(valid(id)){console.error(e);message("Unable to open location. Search again.");}}
                };results.append(button);
            }
            results.scrollTop=0;
        }
        function search(){
            clearTimeout(timer);const id=++generation;const query=searchInput.value.trim();
            clear.hidden=!searchInput.value;actions.hidden=!!query;
            if(!query){token=null;results.replaceChildren();results.setAttribute("aria-busy","false");return;}
            shimmer();
            timer=setTimeout(async()=>{
                try{
                    const lib=await getLibrary();if(!valid(id))return;
                    token ||= new lib.AutocompleteSessionToken();
                    const {suggestions}=await lib.AutocompleteSuggestion.fetchAutocompleteSuggestions({input:query,sessionToken:token,includedRegionCodes:["in"]});
                    if(!valid(id))return;
                    const predictions=(suggestions||[]).map(x=>x.placePrediction).filter(Boolean);
                    if(predictions.length)render(predictions);else message("No locations found");
                }catch(e){if(valid(id)){console.error(e);message("Unable to search locations. Please try again.");}}
            },350);
        }
        searchInput.addEventListener("input",search);
        clear.onclick=e=>{e.stopPropagation();searchInput.value="";search();searchInput.focus();};
        function viewport(){if(!isOpen())return;locationPage.style.height=(window.visualViewport?.height||window.innerHeight)+"px";locationPage.style.top=(window.visualViewport?.offsetTop||0)+"px";}
        window.visualViewport?.addEventListener("resize",viewport);
        window.visualViewport?.addEventListener("scroll",viewport);
        window.addEventListener("resize",viewport);
        for(const name of ["touchstart","touchmove","touchend","wheel"])results.addEventListener(name,e=>e.stopPropagation(),{passive:true});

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
            viewport();

        }


        /* CLOSE LOCATION PAGE */

        function closeLocationPage() {
            searchInput.value=""; search(); locationPage.style.height=""; locationPage.style.top="";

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
