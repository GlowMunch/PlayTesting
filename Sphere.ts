
import { Vector3 } from "./Yuu API/Basic Types/Vector3";
import { Quaternion } from "./Yuu API/Basic Types/Quaternion";
import { Color } from "./Yuu API/Basic Types/Color";

import { Player } from "./Yuu API/Player";
import { Controller } from "./Yuu API/Controller";
import { spawnPrimitive } from "./Yuu API/SpawnPrimitive";
import { registerStart } from "./Yuu API/RegisterStart";

// Register our startup function
registerStart(start);

// Set up the trigger input
function start() {
    Controller.subscribe(
        "rightTrigger",
        "Pressed",
        spawnSphere
    );
}

// Create a sphere when the trigger is pressed
function spawnSphere() {

    // Get the right hand position
    const handPosition =
        Player.rightHand.position.get() ?? Vector3.zero;

    // Get the direction the hand is pointing
    const handForward =
        Player.rightHand.forward.get() ?? Vector3.zero;

    // Calculate a position 2 metres in front of the hand
    const spawnPosition = handPosition.add(
        handForward.multiply(2)
    );

    // Create the sphere
 spawnPrimitive.sphere(
    16,                 // Columns (horizontal segments)
    12,                 // Rows (vertical segments)
    spawnPosition,      // Position
    0.25,               // Diameter
    Quaternion.one,     // Rotation
    Color.blue,         // Color
    1,                  // Transparency
    "Sphere",           // Collider type
    "Physics",          // Entity type
    undefined           // Parent
);
}
