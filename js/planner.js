// Planner module

// planner.js

// const mission = {

//     name: "Untitled Mission",
//     waypoints: [],
//     obstacles: [],
//     battery: 100,
//     estimatedFlightTime: 0,
//     totalDistance: 0

// };
let missionPath = null;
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
        drawMissionPath();

        state.mission.totalDistance = calculateDistance();


        state.mission.estimatedFlightTime =
            calculateFlightTime(
                state.mission.totalDistance
            );


        state.mission.estimatedBattery =
            calculateBatteryUsage(
                state.mission.totalDistance
            );


        updateDashboard();
        console.log(state.mission);

}

function drawMissionPath() {

    const points = state.mission.waypoints.map(point => [
        point.latitude,
        point.longitude
    ]);


    if (missionPath) {
        map.removeLayer(missionPath);
    }


    missionPath = L.polyline(points, {
        color: "blue",
        weight: 4
    }).addTo(map);

}

function calculateDistance() {

    let totalDistance = 0;

    const waypoints = state.mission.waypoints;

    for(let i = 0; i < waypoints.length - 1; i++) {

        const pointA = L.latLng(
            waypoints[i].latitude,
            waypoints[i].longitude
        );

        const pointB = L.latLng(
            waypoints[i+1].latitude,
            waypoints[i+1].longitude
        );

        totalDistance += pointA.distanceTo(pointB);

    }

    return (totalDistance / 1000).toFixed(2);

}