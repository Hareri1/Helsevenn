const state = {

    meds: [

        {
            name: "Paracet",
            dose: "500 mg",
            time: "08:00",
            taken: true
        },

        {
            name: "C-vitamin",
            dose: "1 tablett",
            time: "08:30",
            taken: true
        }

    ],

    selectedTime: null,

    selectedDay: 0,

    feedbackChoice: null

};


// Bytte side
function showScreen(id) {

    const screens =
        document.querySelectorAll(".screen");

    screens.forEach(screen => {

        screen.classList.remove("active");

    });

    document
        .getElementById(id)
        .classList.add("active");


    if (id === "overview") {

        renderOverview();

    }


    if (id === "confirmation") {

        renderConfirmation();

    }


    if (id === "log") {

        renderLog();

    }


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// Dagens oversikt
function renderOverview() {

    const list =
        document.getElementById("todayList");

    list.innerHTML = "";


    state.meds.forEach(med => {

        list.innerHTML += `

            <div class="med-row">

                <div>

                    <strong>
                        ${med.time} ${med.name}
                    </strong>

                    <br>

                    <small>
                        ${med.dose}
                    </small>

                </div>

                <div class="checkmark">

                    ${med.taken ? "✓" : "○"}

                </div>

            </div>

        `;

    });


    const progress =
        document.getElementById(
            "weekProgress"
        );

    progress.innerHTML = "";


    const values =
        [90, 95, 75, 88, 100, 92, 96];


    values.forEach(value => {

        progress.innerHTML += `

            <div
                class="progress-bar"
                style="height:${value / 2}px">
            </div>

        `;

    });


    const taken =
        state.meds.filter(
            med => med.taken
        ).length;


    const percentage =
        state.meds.length
            ? Math.round(
                taken /
                state.meds.length *
                100
              )
            : 0;


    document
        .getElementById("weekPercent")
        .textContent =
        percentage + "%";
}


// Legg til medisin
document
    .getElementById("medForm")
    .addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const name =
                document
                .getElementById("medName")
                .value
                .trim();


            const dose =
                document
                .getElementById("medDose")
                .value
                .trim();


            const form =
                document
                .getElementById("medFormType")
                .value;


            state.meds.push({

                name: name,

                dose:
                    dose +
                    " · " +
                    form,

                time: "08:00",

                taken: false

            });


            this.reset();


            alert(
                name +
                " er lagt til."
            );


            showScreen("overview");

        }
);


// Simulert skanning
function simulateScan() {

    document
        .getElementById("scanStatus")
        .textContent =
        "✓ Skanning simulert – Paracet 500 mg funnet.";


    document
        .getElementById("medName")
        .value =
        "Paracet";


    document
        .getElementById("medDose")
        .value =
        "500 mg";
}


// Bytte dag
function changeDay(amount) {

    state.selectedDay += amount;


    const labels = [
        "I går",
        "I dag",
        "I morgen"
    ];


    const index =
        state.selectedDay + 1;


    document
        .getElementById("calendarDay")
        .textContent =
        labels[index] ||
        "Annen dag";
}


// Velge tidspunkt
function selectTime(
    button,
    label,
    time
) {

    state.selectedTime = {

        label: label,

        time: time

    };


    document
        .querySelectorAll(
            ".time-options button"
        )
        .forEach(btn => {

            btn.classList.remove(
                "selected"
            );

        });


    button.classList.add(
        "selected"
    );


    document
        .getElementById(
            "selectedTime"
        )
        .textContent =
        `Valgt: ${label} kl. ${time}`;
}


// Lagre tidsplan
function saveSchedule() {

    if (!state.selectedTime) {

        alert(
            "Velg en tid først."
        );

        return;
    }


    if (state.meds.length) {

        const targetMed = state.meds.find(med => !med.taken) || state.meds[0];
    if (targetMed) {
        targetMed.time = state.selectedTime.time;
    }
            state.selectedTime.time;

    }


    alert(
        `Tidsplan lagret: ` +
        `${state.selectedTime.label} ` +
        `kl. ${state.selectedTime.time}`
    );


    showScreen("overview");
}


// Ta medisin
function takeMedicine() {

    if (state.meds.length) {

<<<<<<< Updated upstream:app.js
        const nextMed = state.meds.find(med => !med.taken) || state.meds[0];
    if (nextMed) {
        nextMed.taken = true;
    }
            true;
=======
        state.meds[0].taken = true;
>>>>>>> Stashed changes:helsevenn.js

    }

    showScreen("confirmation");

}

    
// Utsett
function skipMedicine() {

    document
        .getElementById("reminderText")
        .textContent =
        "Påminnelsen er utsatt. Du får et nytt varsel senere.";

}


// Bekreftelse
function renderConfirmation() {

    const box =
        document
        .getElementById(
            "confirmedMeds"
        );


    box.innerHTML =
        state.meds.map(
            med => `

                <div class="confirmed-item">

                    ✓ ${med.name}

                    <span>

                        ${
                            med.taken
                            ? "Tatt"
                            : "Ikke tatt"
                        }

                    </span>

                </div>

            `
        ).join("");
}


// Medisinlogg
function renderLog() {

    const grid =
        document
        .getElementById(
            "weekGrid"
        );


    const days = [
        "Mo",
        "Ti",
        "On",
        "To",
        "Fr",
        "Sa",
        "So"
    ];


    grid.innerHTML =
        days.map(
            (day, index) => `

                <div
                    class="week-day
                    ${
                        index < 5
                        ? "done"
                        : ""
                    }">

                    ${day}

                    <br>

                    ${
                        index < 5
                        ? "✓"
                        : "○"
                    }

                </div>

            `
        ).join("");


    document
        .getElementById(
            "missedList"
        )
        .innerHTML = `

            <div class="missed">
                ✕ Missed dose – eksempel
            </div>

            <div class="missed">
                ✕ Missed dose – eksempel
            </div>

        `;
}


// Tilbakemelding
function feedback(choice) {

    state.feedbackChoice =
        choice;


    alert(
        "Du valgte: " +
        choice
    );
}


// Send tilbakemelding
function sendFeedback() {

    alert(
        "Takk for tilbakemeldingen!"
    );


    document
        .getElementById(
            "feedbackText"
        )
        .value = "";
}


// Start appen
renderOverview();