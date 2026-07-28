// UI module

const addWaypointBtn = document.getElementById("addWaypointBtn");

addWaypointBtn.addEventListener("click", () => {

    state.currentMode = "addWaypoint";
    console.log("Waypoint Mode Activated");

});

function updateDashboard(){

    document.getElementById("distanceValue").innerText =
        state.mission.totalDistance;


    document.getElementById("flightTimeValue").innerText =
        state.mission.estimatedFlightTime;


    const batteryRemaining =
        100 - state.mission.estimatedBattery;


    document.getElementById("batteryValue").innerText =
        batteryRemaining.toFixed(2);

}