// MAP INIT
const map = L.map('map').setView([28.6139, 77.2090], 12);

// TILE
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap'
}).addTo(map);


// HOTSPOT DATA
const hotspots = [
    { id: 1, lat: 28.61, lng: 77.21, severity: "High" },
    { id: 2, lat: 28.62, lng: 77.22, severity: "Medium" },
    { id: 3, lat: 28.60, lng: 77.20, severity: "Low" },
    { id: 4, lat: 28.63, lng: 77.23, severity: "High" }
];


// COLOR FUNCTION
function getColor(sev) {
    if (sev === "High") return "red";
    if (sev === "Medium") return "orange";
    return "green";
}


// ADD MARKERS
hotspots.forEach(h => {
    L.circleMarker([h.lat, h.lng], {
        radius: 10,
        color: getColor(h.severity),
        fillOpacity: 0.7
    })
    .addTo(map)
    .bindPopup(`🔥 Area ${h.id}<br>Severity: ${h.severity}`);
});


// BUTTON LOGIC
const btn = document.getElementById("optimize-btn");
const status = document.getElementById("system-status");
const table = document.getElementById("allocation-body");
const loader = document.getElementById("loader");


btn.addEventListener("click", () => {

    // UI CHANGES
    btn.disabled = true;
    btn.innerText = "Running...";
    status.innerText = "Processing...";
    status.style.color = "orange";
    loader.style.display = "block";

    table.innerHTML = "";

    setTimeout(() => {

        hotspots.forEach(h => {

            let patrol, risk;

            if (h.severity === "High") {
                patrol = "🚓 Unit A";
                risk = Math.floor(Math.random() * 30) + 70;
            } else if (h.severity === "Medium") {
                patrol = "🚔 Unit B";
                risk = Math.floor(Math.random() * 30) + 40;
            } else {
                patrol = "🚗 Unit C";
                risk = Math.floor(Math.random() * 30) + 10;
            }

            // ROW ANIMATION
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${h.id}</td>
                <td>${h.severity}</td>
                <td>${patrol}</td>
                <td>${risk}</td>
            `;

            row.style.opacity = 0;
            table.appendChild(row);

            setTimeout(() => {
                row.style.transition = "0.5s";
                row.style.opacity = 1;
            }, 100);
        });

        // FINAL UI UPDATE
        status.innerText = "Completed ✅";
        status.style.color = "lime";
        loader.style.display = "none";

        btn.disabled = false;
        btn.innerText = "🚀 Run Patrol Optimization";

    }, 2000);
});