const trainingen =
JSON.parse(localStorage.getItem("trainingen")) || [];

function berekenPace() {

    const tijd =
    document.getElementById("doeltijd").value;

    if (!tijd) return;

    const delen = tijd.split(":");

    const uren = Number(delen[0]);
    const minuten = Number(delen[1]);

    const totaalMinuten =
    uren * 60 + minuten;

    const pace =
    totaalMinuten / 42.195;

    const paceMin =
    Math.floor(pace);

    const paceSec =
    Math.round((pace - paceMin) * 60);

    const snelheid =
    42.195 / (totaalMinuten / 60);

    document.getElementById("resultaat").innerHTML = `
        <p><strong>Pace:</strong> ${paceMin}:${String(paceSec).padStart(2, "0")} / km</p>
        <p><strong>Snelheid:</strong> ${snelheid.toFixed(1)} km/u</p>
    `;
}

function berekenCountdown() {

    const datum =
    document.getElementById("marathonDatum").value;

    if (!datum) return;

    const marathon =
    new Date(datum);

    const vandaag =
    new Date();

    const verschil =
    marathon - vandaag;

    const dagen =
    Math.ceil(verschil / (1000 * 60 * 60 * 24));

    document.getElementById("countdown").innerHTML =
        `<strong>Nog ${dagen} dagen tot je marathon!</strong>`;
}

function voegTrainingToe() {

    const datum =
    document.getElementById("datum").value;

    const type =
    document.getElementById("type").value;

    const afstand =
    parseFloat(
        document.getElementById("afstand").value
    );

    if (!datum || !afstand) {
        return;
    }

    trainingen.push({
        datum,
        type,
        afstand
    });

    lokaalOpslaan();
    toonTrainingen();
}

function lokaalOpslaan() {

    localStorage.setItem(
        "trainingen",
        JSON.stringify(trainingen)
    );
}

function toonTrainingen() {

    const lijst =
    document.getElementById("trainingLijst");

    lijst.innerHTML = "";

    let totaalKm = 0;

    trainingen.forEach(training => {

        totaalKm += training.afstand;

        lijst.innerHTML += `
        <div class="training">
            <strong>${training.type}</strong><br>
            📅 ${training.datum}<br>
            📏 ${training.afstand} km
        </div>
        `;
    });

    document.getElementById("totaleKm").innerText =
        totaalKm.toFixed(1);

    document.getElementById("aantalTrainingen").innerText =
        trainingen.length;
}

toonTrainingen();