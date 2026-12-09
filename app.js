const state = {
    meds: [
        { name: "Paracet", dose: "500 mg", time: "08:00", taken: true },
        { name: "C-vitamin", dose: "1 tablett", time: "08:30", taken: true }
    ],
    selectedTime: null,
    selectedDay: 0,
    feedbackChoice: null,
    lastTaken: null
};

// Bytt mellom sidene i appen.
function showScreen(id) {
    const target = document.getElementById(id);
    if (!target) return;

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });
    target.classList.add("active");

    if (id === "overview") renderOverview();
    if (id === "confirmation") renderConfirmation();
    if (id === "log") renderLog();

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Vis dagens medisiner og fremdrift.
function renderOverview() {
    const list = document.getElementById("todayList");
    list.innerHTML = "";

    if (state.meds.length === 0) {
        list.innerHTML = '<p class="empty-message">Du har ikke lagt til noen medisiner ennå.</p>';
    } else {
        state.meds.forEach(med => {
            const row = document.createElement("div");
            row.className = "med-row";

            const details = document.createElement("div");
            const name = document.createElement("strong");
            name.textContent = `${med.time} ${med.name}`;
            const dose = document.createElement("small");
            dose.textContent = med.dose;
            details.append(name, document.createElement("br"), dose);

            const status = document.createElement("div");
            status.className = "checkmark";
            status.textContent = med.taken ? "✓" : "○";
            status.setAttribute("aria-label", med.taken ? "Tatt" : "Ikke tatt");

            row.append(details, status);
            list.appendChild(row);
        });
    }

    const total = state.meds.length;
    const taken = state.meds.filter(med => med.taken).length;
    const percentage = total ? Math.round((taken / total) * 100) : 0;

    const progress = document.getElementById("weekProgress");
    progress.innerHTML = "";
    [90, 95, 75, 88, 100, 92, 96].forEach(value => {
        const bar = document.createElement("div");
        bar.className = "progress-bar";
        bar.style.height = `${value / 2}px`;
        progress.appendChild(bar);
    });

    document.getElementById("weekPercent").textContent = `${percentage}%`;
}

// Legg til en ny medisin.
document.getElementById("medForm").addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("medName").value.trim();
    const dose = document.getElementById("medDose").value.trim();
    const form = document.getElementById("medFormType").value;

    if (!name || !dose) {
        alert("Fyll inn navn og dosering.");
        return;
    }

    state.meds.push({
        name,
        dose: `${dose} · ${form}`,
        time: "08:00",
        taken: false
    });

    event.target.reset();
    document.getElementById("scanStatus").textContent = "";
    alert(`${name} er lagt til.`);
    showScreen("overview");
});

// Dette er bare en simulering – den bruker ikke kameraet.
function simulateScan() {
    document.getElementById("scanStatus").textContent =
        "✓ Skanning simulert – Paracet 500 mg funnet.";
    document.getElementById("medName").value = "Paracet";
    document.getElementById("medDose").value = "500 mg";
}

// Bytt dag i tidsplanen.
function changeDay(amount) {
    state.selectedDay = Math.max(-1, Math.min(1, state.selectedDay + amount));
    const labels = ["I går", "I dag", "I morgen"];
    document.getElementById("calendarDay").textContent = labels[state.selectedDay + 1];
}

// Velg tidspunkt.
function selectTime(button, label, time) {
    state.selectedTime = { label, time };

    document.querySelectorAll(".time-options button").forEach(btn => {
        btn.classList.remove("selected");
    });
    button.classList.add("selected");
    document.getElementById("selectedTime").textContent = `Valgt: ${label} kl. ${time}`;
}

// Lagre valgt tidspunkt på neste medisin som ikke er tatt.
function saveSchedule() {
    if (!state.selectedTime) {
        alert("Velg en tid først.");
        return;
    }

    const targetMed = state.meds.find(med => !med.taken);
    if (!targetMed) {
        alert("Legg til en medisin som ikke allerede er registrert som tatt, før du setter tidspunkt.");
        return;
    }

    targetMed.time = state.selectedTime.time;
    alert(`Tidsplan lagret for ${targetMed.name}: ${state.selectedTime.label} kl. ${state.selectedTime.time}.`);
    showScreen("overview");
}

// Registrer neste medisin som ikke er tatt.
function takeMedicine() {
    const nextMed = state.meds.find(med => !med.taken);

    if (!nextMed) {
        document.getElementById("reminderText").textContent =
            "Alle medisinene i listen er allerede registrert som tatt.";
        showScreen("confirmation");
        return;
    }

    nextMed.taken = true;
    state.lastTaken = nextMed.name;
    showScreen("confirmation");
}

// Utsett påminnelsen. Dette er en prototype og lager ikke et ekte varsel.
function skipMedicine() {
    document.getElementById("reminderText").textContent =
        "Påminnelsen er utsatt. I denne prototypen blir det ikke sendt et nytt automatisk varsel.";
}

// Vis status for alle medisiner.
function renderConfirmation() {
    const box = document.getElementById("confirmedMeds");
    box.innerHTML = "";

    if (state.meds.length === 0) {
        box.textContent = "Ingen medisiner er lagt til ennå.";
        return;
    }

    state.meds.forEach(med => {
        const item = document.createElement("div");
        item.className = "confirmed-item";

        const name = document.createElement("span");
        name.textContent = med.taken ? "Tatt" : "Ikke tatt";
        const label = document.createElement("strong");
        label.textContent = med.name;

        item.append(label, name);
        box.appendChild(item);
    });
}

// Vis enkel logg.
function renderLog() {
    const grid = document.getElementById("weekGrid");
    const days = ["Ma", "Ti", "On", "To", "Fr", "Lø", "Sø"];
    grid.innerHTML = "";

    days.forEach((day, index) => {
        const cell = document.createElement("div");
        cell.className = `week-day${index < 5 ? " done" : ""}`;
        cell.textContent = `${day} ${index < 5 ? "✓" : "○"}`;
        grid.appendChild(cell);
    });

    const missedList = document.getElementById("missedList");
    missedList.innerHTML = "";
    const notTaken = state.meds.filter(med => !med.taken);

    if (notTaken.length === 0) {
        missedList.innerHTML = '<p class="empty-message">Ingen medisiner mangler registrering i dag.</p>';
    } else {
        notTaken.forEach(med => {
            const item = document.createElement("div");
            item.className = "missed";
            item.textContent = `○ ${med.name} – ikke registrert som tatt`;
            missedList.appendChild(item);
        });
    }
}

// Velg tilbakemelding.
function feedback(choice) {
    state.feedbackChoice = choice;
    alert(`Du valgte: ${choice}`);
}

// Send tilbakemelding.
function sendFeedback() {
    const message = document.getElementById("feedbackText").value.trim();

    if (!state.feedbackChoice && !message) {
        alert("Velg Ja eller Nei, eller skriv en tilbakemelding først.");
        return;
    }

    alert("Takk for tilbakemeldingen!");
    document.getElementById("feedbackText").value = "";
    state.feedbackChoice = null;
}

// Start appen når HTML-en er lastet.
renderOverview();
