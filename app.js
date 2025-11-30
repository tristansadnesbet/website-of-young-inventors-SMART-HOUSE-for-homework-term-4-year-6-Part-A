function changeScreen(type) {
    const screen = document.getElementById("phone-screen");

    if (type === "clean") {
        screen.innerHTML = `
            <h2>Cleaning Scheduler</h2>
            <p>Next clean: 3:00 PM</p>
            <p>Status: In progress...</p>
            <div class="circle-loader"></div>
        `;
    }

    if (type === "security") {
        screen.innerHTML = `
            <h2>Security Hub</h2>
            <p>Doors: Locked</p>
            <p>Cameras: Online</p>
            <p>Motion Sensors: Active</p>
        `;
    }

    if (type === "energy") {
        screen.innerHTML = `
            <h2>Energy Control</h2>
            <p>AC: 22°C</p>
            <p>Lights: Auto Mode</p>
            <p>Energy Saving: Enabled</p>
        `;
    }

    if (type === "kitchen") {
        screen.innerHTML = `
            <h2>Smart Kitchen</h2>
            <p>Oven: Preheating</p>
            <p>Time left: 10 mins</p>
            <p>Auto-Recipe Mode: ON</p>
        `;
    }

    if (type === "reminders") {
        screen.innerHTML = `
            <h2>Schedule</h2>
            <p>7:00 AM — Wake up</p>
            <p>8:30 AM — Leave House</p>
            <p>5:00 PM — Auto-Clean</p>
            <p>8:00 PM — Dinner Ready</p>
        `;
    }
}