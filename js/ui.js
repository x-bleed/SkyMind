// UI module

const addWaypointBtn = document.getElementById("addWaypointBtn");

addWaypointBtn.addEventListener("click", () => {

    state.currentMode = "addWaypoint";
    console.log("Waypoint Mode Activated");

});
