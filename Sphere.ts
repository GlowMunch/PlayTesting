
import { Vector3 } from "./Yuu API/Basic Types/Vector3";
import { Quaternion } from "./Yuu API/Basic Types/Quaternion";
import { Color } from "./Yuu API/Basic Types/Color";
import { Player } from "./Yuu API/Player";
import { Controller } from "./Yuu API/Controller";
import { spawnPrimitive } from "./Yuu API/SpawnPrimitive";
import { registerStart } from "./Yuu API/RegisterStart";
import { Raycast } from "./Yuu API/Raycast"
import { Entity } from "./Yuu API/Entity/Entity";
// import { entityRayClick_Data } from "./Yuu API/EntityRayClick_Data";
import { Events } from "./Yuu API/Events";



registerStart(start);

let startTime = 0;
let diameter = 0.1;
let isHolding = false;
let mySphere: Entity | undefined;

function start() {
    Controller.subscribe("rightTrigger", "Pressed", triggerPressed);
    Controller.subscribe("rightTrigger", "Update", update);
    Controller.subscribe("rightTrigger", "Released", triggerReleased);
    Events.onPhysicsUpdate(updateAim);
}

function triggerPressed() {
    drawRayCast(rightRayCastData);

    startTime = Date.now();
    isHolding = true;

    diameter = 0.1;
    spawnSphere();
}

function triggerReleased() {
    isHolding = false;
}

// function update() {
//     if (isHolding && mySphere) {
//         const elapsedTime = Date.now() - startTime;
//         const elapsedSeconds = elapsedTime / 1000;

//         diameter = 0.1 + elapsedSeconds * 0.5;

//         mySphere.scale = new Vector3(diameter, diameter, diameter);
//     }
// }

function update() {
    if (isHolding && mySphere) {
        const elapsedTime = Date.now() - startTime;
        const elapsedSeconds = elapsedTime / 1000;

        diameter = 0.1 + elapsedSeconds * 0.5;

        mySphere.scale = new Vector3(
            diameter,
            diameter,
            diameter
        );

        // Temporarily stop moving the sphere
        // mySphere.pos = aimPosition;
    }
}

let colorIndex = 0;

let colors: Color[] = [Color.purple, Color.magenta, Color.lavender, Color.pink, Color.red, Color.orange, Color.yellow, Color.green, Color.cyan, Color.blue, Color.black, Color.darkGray, Color.gray, Color.lightGray, Color.white];

type RayCastData = {
    pointer: Entity;
    previewSphere: Entity;
};

let aimPosition = Vector3.zero;

const rightRayCastData: RayCastData = {
    pointer: spawnPrimitive.cube(
        new Vector3(0, -10, 0),
        Vector3.one,
        Quaternion.one,
        Color.blue,
        0.5,
        false,
        "Empty",
        undefined
    ),

    previewSphere: spawnPrimitive.sphere(
        16,
        12,
        new Vector3(0, -10, 0),
        0.1,
        Quaternion.one,
        Color.blue,
        0.35,
        "None",
        "Empty",
        undefined
    )
};

let mode = 0;

function drawRayCast(perHandData: RayCastData) {
    const handPos =
        Player.rightHand.position.get() ?? Vector3.zero;

    const handForward =
        Player.rightHand.forward.get() ?? Vector3.zero;

    const rayHit = Raycast.directional(
        handPos,
        handForward,
        3.5,
        { getEntity: true }
    );

    // Determine Sphere Location From Controller
    let rayDistance = 3.5;

    if (rayHit) {
        aimPosition = rayHit.pos;
        rayDistance = rayHit.distance;
    } else {
        aimPosition = handPos.add(handForward.multiply(3.5));
    }

    // Position visible ray _ hand and target
    const rayMidpoint = handPos.lerp(aimPosition, 0.5);

    perHandData.pointer.pos = rayMidpoint;

    // Make ray extend from the hand to the target
    perHandData.pointer.scale = new Vector3(
        0.001,
        0.005,
        rayDistance
    );

    perHandData.pointer.rot =
        Quaternion.lookAt(handForward, Vector3.up);

    // Move the preview sphere to the target
    perHandData.previewSphere.pos = aimPosition;
}

function updateAim() {
    drawRayCast(rightRayCastData);

    // if (isHolding && mySphere) {

    //     mySphere.pos = aimPosition;


        rightRayCastData.previewSphere.pos = new Vector3(0, -10, 0);
    // }
}

// Create sphere
function spawnSphere() {
    mySphere = spawnPrimitive.sphere(
        16,
        12,
        aimPosition,
        diameter,
        Quaternion.one,
        Color.blue,
        1,
        "Sphere",
        "Physics",
        undefined
    );
}
