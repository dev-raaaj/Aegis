/* =====================================================
   SPACEOPS / SATSAFE DEMO
===================================================== */


/* ================= STATE ================= */

let selectedSatellite = null;

let orbitAdjustment = 0;

let simulationTime = 0;

let conjunctionActive = false;

let maneuverCompleted = false;


/* ================= SATELLITES ================= */

const satellites = {

    "GIX-01": {
        altitude: 540,
        velocity: 7.6,
        fuel: 82,
        battery: 94
    },

    "NOVA-07": {
        altitude: 610,
        velocity: 7.5,
        fuel: 76,
        battery: 91
    }

};


/* ================= ELEMENTS ================= */

const satelliteName =
    document.getElementById("satelliteName");

const altitude =
    document.getElementById("altitude");

const velocity =
    document.getElementById("velocity");

const fuel =
    document.getElementById("fuel");

const battery =
    document.getElementById("battery");

const maneuverButton =
    document.getElementById("maneuverButton");

const maneuverPanel =
    document.getElementById("maneuverPanel");

const orbitSlider =
    document.getElementById("orbitSlider");

const orbitValue =
    document.getElementById("orbitValue");

const riskStatus =
    document.getElementById("riskStatus");

const riskDetails =
    document.getElementById("riskDetails");

const missDistance =
    document.getElementById("missDistance");

const tca =
    document.getElementById("tca");

const conjunctionMarker =
    document.getElementById("conjunctionMarker");

const geminiButton =
    document.getElementById("geminiButton");

const aiModal =
    document.getElementById("aiModal");

const aiResponse =
    document.getElementById("aiResponse");

const serverOverlay =
    document.getElementById("serverOverlay");

const serverMessage =
    document.getElementById("serverMessage");

const gixSatellite =
    document.getElementById("gixSatellite");

const novaSatellite =
    document.getElementById("novaSatellite");

const gixFleet =
    document.getElementById("gixFleet");

const novaFleet =
    document.getElementById("novaFleet");

const timeDisplay =
    document.getElementById("timeDisplay");

const timeProgress =
    document.getElementById("timeProgress");

const conjunctionButton =
    document.getElementById("conjunctionButton");


/* ================= SELECT SATELLITE ================= */

function selectSatellite(name) {

    selectedSatellite = name;

    const data = satellites[name];


    satelliteName.textContent = name;

    altitude.textContent =
        data.altitude + " km";

    velocity.textContent =
        data.velocity + " km/s";

    fuel.textContent =
        data.fuel + "%";

    battery.textContent =
        data.battery + "%";


    maneuverButton.disabled = false;


    /* Fleet highlight */

    gixFleet.classList.remove("selected");

    novaFleet.classList.remove("selected");


    if (name === "GIX-01") {

        gixFleet.classList.add("selected");

        gixSatellite.classList.add("selected");

        novaSatellite.classList.remove("selected");

    }


    if (name === "NOVA-07") {

        novaFleet.classList.add("selected");

        novaSatellite.classList.add("selected");

        gixSatellite.classList.remove("selected");

    }

}


/* ================= MANEUVER PANEL ================= */

function openManeuver() {

    if (!selectedSatellite) {

        return;

    }


    maneuverPanel.style.display = "block";

}


/* ================= SLIDER ================= */

orbitSlider.addEventListener(
    "input",
    function () {

        orbitAdjustment =
            Number(this.value);

        orbitValue.textContent =
            orbitAdjustment;


        if (conjunctionActive) {

            calculateRisk();

        }

    }
);


/* ================= SIMULATE CONJUNCTION ================= */

function simulateConjunction() {

    conjunctionActive = true;

    maneuverCompleted = false;


    /*
        Force the scenario into
        a dangerous state.
    */

    orbitAdjustment = 50;

    orbitSlider.value = 50;

    orbitValue.textContent = 50;


    /* Select GIX */

    selectSatellite("GIX-01");


    maneuverPanel.style.display =
        "block";


    /* Show warning */

    conjunctionMarker.classList.add(
        "active"
    );


    calculateRisk();


    conjunctionButton.textContent =
        "⚠ CONJUNCTION ACTIVE";


    conjunctionButton.disabled = true;


    /*
        Show sovereign server
        communication after a short delay.
    */

    setTimeout(
        showServerCoordination,
        1000
    );

}


/* ================= RISK ENGINE ================= */

function calculateRisk() {

    if (!conjunctionActive) {

        setSafeState();

        return;

    }


    const adjustment =
        Math.abs(orbitAdjustment);


    /* ================= HIGH ================= */

    if (
        adjustment >= 40 &&
        !maneuverCompleted
    ) {

        riskStatus.className =
            "risk-status high";


        riskStatus.textContent =
            "🔴 HIGH-RISK CONJUNCTION";


        riskDetails.textContent =
            "GIX-01 and NOVA-07 are projected to make a dangerously close approach.";


        missDistance.textContent =
            "1.8 km";


        tca.textContent =
            "04:32";


        conjunctionMarker.classList.add(
            "active"
        );


        geminiButton.disabled = false;


        return;

    }


    /* ================= MEDIUM ================= */

    if (
        adjustment >= 20 &&
        !maneuverCompleted
    ) {

        riskStatus.className =
            "risk-status medium";


        riskStatus.textContent =
            "🟡 POTENTIAL CONJUNCTION";


        riskDetails.textContent =
            "The satellites are approaching a potentially conflicting orbital region.";


        missDistance.textContent =
            "6.4 km";


        tca.textContent =
            "12:45";


        conjunctionMarker.classList.remove(
            "active"
        );


        geminiButton.disabled = false;


        return;

    }


    setSafeState();

}


/* ================= SAFE STATE ================= */

function setSafeState() {

    riskStatus.className =
        "risk-status safe";


    riskStatus.textContent =
        "🟢 NO CONJUNCTION";


    riskDetails.textContent =
        "Orbital environment currently stable.";


    missDistance.textContent =
        "12.4 km";


    tca.textContent =
        "—";


    conjunctionMarker.classList.remove(
        "active"
    );

}


/* ================= MANEUVER ================= */

function applyManeuver() {

    if (!selectedSatellite) {

        return;

    }


    if (selectedSatellite !== "GIX-01") {

        alert(
            "GIX-01 is the controlled satellite in this demo."
        );

        return;

    }


    /*
        If a conjunction is active,
        the correct maneuver resolves it.
    */

    if (conjunctionActive) {

        maneuverCompleted = true;

        orbitAdjustment = 10;

        orbitSlider.value = 10;

        orbitValue.textContent = 10;


        satellites["GIX-01"].fuel -= 2;


        fuel.textContent =
            satellites["GIX-01"].fuel + "%";


        resolveConjunction();


        return;

    }


    orbitAdjustment =
        Number(orbitSlider.value);


    satellites["GIX-01"].fuel =
        Math.max(
            0,
            satellites["GIX-01"].fuel - 1
        );


    fuel.textContent =
        satellites["GIX-01"].fuel + "%";


    calculateRisk();

}


/* ================= RESOLVE ================= */

function resolveConjunction() {

    riskStatus.className =
        "risk-status safe";


    riskStatus.textContent =
        "🟢 MISSION SAFE";


    riskDetails.textContent =
        "Maneuver completed. Predicted miss distance has increased and the conjunction risk is reduced.";


    missDistance.textContent =
        "12.4 km";


    tca.textContent =
        "RESOLVED";


    conjunctionMarker.classList.remove(
        "active"
    );


    maneuverButton.textContent =
        "✓ MANEUVER COMPLETE";


    geminiButton.disabled = true;


    conjunctionButton.disabled = false;

    conjunctionButton.textContent =
        "↻ SIMULATE AGAIN";


    setTimeout(() => {

        maneuverButton.textContent =
            "MANEUVER SATELLITE";

    }, 2500);

}


/* ================= GEMINI ================= */

function askGemini() {

    if (!conjunctionActive) {

        return;

    }


    aiResponse.innerHTML = `

        <strong>Situation:</strong><br>

        GIX-01 and NOVA-07 are projected to
        enter a close-approach region.


        <br><br>


        <strong>Risk assessment:</strong><br>

        Current simulated miss distance is
        <strong>1.8 km</strong>, with an estimated
        time to closest approach of
        <strong>04:32</strong>.


        <br><br>


        <strong>Analysis:</strong><br>

        The predicted trajectories indicate
        an elevated conjunction risk.
        A controlled maneuver should be
        evaluated before the predicted
        closest approach.

    `;


    aiModal.style.display =
        "flex";

}


/* ================= CLOSE AI ================= */

function closeGemini() {

    aiModal.style.display =
        "none";

}


/* ================= SERVER COORDINATION ================= */

function showServerCoordination() {

    serverOverlay.style.display =
        "flex";


    serverMessage.textContent =
        "GIX SERVER → SATSAFE: Conjunction data received";


    setTimeout(() => {

        serverMessage.textContent =
            "SATSAFE → NOVA SERVER: Risk alert coordinated";

    }, 1500);


    setTimeout(() => {

        serverMessage.textContent =
            "Operator coordination established";

    }, 3000);


    setTimeout(() => {

        serverOverlay.style.display =
            "none";

    }, 4500);

}


/* ================= TIME ================= */

function changeTime(amount) {

    simulationTime += amount;


    simulationTime =
        Math.max(
            0,
            Math.min(
                120,
                simulationTime
            )
        );


    const hours =
        Math.floor(
            simulationTime / 60
        );


    const minutes =
        simulationTime % 60;


    timeDisplay.textContent =
        "T + 00:" +
        String(hours).padStart(2, "0") +
        ":" +
        String(minutes).padStart(2, "0");


    timeProgress.style.width =
        (simulationTime / 120 * 100) +
        "%";

}


/* ================= REPLAY ================= */

function replayScenario() {

    selectedSatellite = null;

    orbitAdjustment = 0;

    simulationTime = 0;

    conjunctionActive = false;

    maneuverCompleted = false;


    satelliteName.textContent =
        "NO SATELLITE";


    altitude.textContent = "---";

    velocity.textContent = "---";

    fuel.textContent = "---";

    battery.textContent = "---";


    maneuverButton.disabled = true;

    maneuverPanel.style.display =
        "none";


    geminiButton.disabled = true;


    conjunctionMarker.classList.remove(
        "active"
    );


    setSafeState();


    gixFleet.classList.remove(
        "selected"
    );

    novaFleet.classList.remove(
        "selected"
    );


    gixSatellite.classList.remove(
        "selected"
    );

    novaSatellite.classList.remove(
        "selected"
    );


    orbitSlider.value = 0;

    orbitValue.textContent = 0;


    timeDisplay.textContent =
        "T + 00:00:00";


    timeProgress.style.width =
        "0%";


    conjunctionButton.disabled =
        false;


    conjunctionButton.textContent =
        "⚠ SIMULATE CONJUNCTION";

}

    