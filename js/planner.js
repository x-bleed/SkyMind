// Planner module

// planner.js

const mission = {

    name: "Untitled Mission",
    waypoints: [],
    obstacles: [],
    battery: 100,
    estimatedFlightTime: 0,
    totalDistance: 0

};

function addWaypoint(lat, lng) {

    const waypoint = {

        id: state.mission.waypoints.length + 1,
        latitude: lat,
        longitude: lng

    };

    state.mission.waypoints.push(waypoint);
    
    L.marker([lat, lng])
        .addTo(map)
        .bindPopup(`Waypoint ${waypoint.id}`);

    console.log(state.mission);

}
