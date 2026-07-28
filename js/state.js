const state = {

    currentMode: "idle",


    drone: {

        model: "Custom UAV",
        batteryCapacity: 100,
        speed: 10,
        consumptionRate: 1.5

    },


    mission: {

        name: "",
        status: "Not Started",
        waypoints: [],
        obstacles: [],
        totalDistance: 0,
        estimatedFlightTime: 0,
        estimatedBattery: 100

    }
    
};