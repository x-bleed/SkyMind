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

        id: mission.waypoints.length + 1,
        latitude: lat,
        longitude: lng

    };

    mission.waypoints.push(waypoint);
    console.log(mission.waypoints);

}
