// Drone module

function calculateFlightTime(distance) {

    const speed = state.drone.speed;
    const distanceMeters = distance * 1000;
    const timeSeconds = distanceMeters / speed;

    return (timeSeconds / 60).toFixed(2);

}

function calculateBatteryUsage(distance) {

    const flightTime = calculateFlightTime(distance);
    const batteryUsed =
        flightTime * state.drone.consumptionRate;

    return batteryUsed.toFixed(2);

}
