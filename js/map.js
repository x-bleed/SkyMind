// Map module
const map = L.map("map").setView([23.8103, 90.4125], 13);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {

    attribution:
        "&copy; OpenStreetMap contributors"

}).addTo(map);