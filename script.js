const eventDate = new Date("2026-12-18T20:00:00-03:00");

function updateCountdown() {
    const remaining = eventDate.getTime() - Date.now();
    const safeRemaining = Math.max(0, remaining);
    const days = Math.floor(safeRemaining / 86400000);
    const hours = Math.floor((safeRemaining % 86400000) / 3600000);
    const minutes = Math.floor((safeRemaining % 3600000) / 60000);
    const seconds = Math.floor((safeRemaining % 60000) / 1000);

    document.getElementById("days").textContent = String(days).padStart(2, "0");
    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);
