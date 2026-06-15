function calculateMotion() {
    const speed = Number(document.getElementById("speed").value);
    const time = Number(document.getElementById("time").value);

    const distance = speed * time;

    document.getElementById(
        "motionResult"
    ).textContent = `Distance = ${distance.toFixed(2)} m`;
}

function calculateEnergy() {
    const mass = Number(document.getElementById("mass").value);
    const velocity = Number(document.getElementById("velocity").value);

    const energy = 0.5 * mass * velocity * velocity;

    document.getElementById(
        "energyResult"
    ).textContent = `Kinetic Energy = ${energy.toFixed(2)} J`;
}

function calculateCurrent() {
    const voltage = Number(document.getElementById("voltage").value);
    const resistance = Number(document.getElementById("resistance").value);

    if (resistance === 0) {
        document.getElementById("circuitResult").textContent =
            "Resistance cannot be zero";
        return;
    }

    const current = voltage / resistance;

    document.getElementById(
        "circuitResult"
    ).textContent = `Current = ${current.toFixed(2)} A`;
}