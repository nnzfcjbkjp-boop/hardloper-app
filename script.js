function berekenPace() {

    const tijd =
    document.getElementById("doeltijd").value;

    if (!tijd) return;

    const delen = tijd.split(":");

    const uren = Number(delen[0]);
    const minuten = Number(delen[1]);

    const totaleMinuten =
        (uren * 60) + minuten;

    const pace =
        totaleMinuten / 42.195;

    const paceMin =
        Math.floor(pace);

    const paceSec =
        Math.round((pace - paceMin) * 60);

    const snelheid =
        42.195 / (totaleMinuten / 60);

    document.getElementById("resultaat").innerHTML =
        `
        <h3>Target Performance</h3>
        <p>Pace: ${paceMin}:${String(paceSec).padStart(2,"0")} / km</p>
        <p>Speed: ${snelheid.toFixed(1)} km/u</p>
        `;
}

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0px)";
        }
    });

});

document.querySelectorAll("section").forEach(section => {

    section.style.opacity = "0";
    section.style.transform = "translateY(40px)";
    section.style.transition = "0.8s";

    observer.observe(section);

});
