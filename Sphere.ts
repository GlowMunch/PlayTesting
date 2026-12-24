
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
let rightHolding = false;
let mySphere: Entity | undefined;
let rightTarget: Entity | undefined;
let leftHolding = false;
let leftTarget: Entity | undefined;
let rightAimPosition = Vector3.zero;
let leftAimPosition = Vector3.zero;
let spheres: Entity[] = [];

let colors: Color[] = [
    Color.purple,
    Color.magenta,
    Color.lavender,
    Color.pink,
    Color.red,
    Color.orange,
    Color.yellow,
    Color.green,
    Color.cyan,
    Color.blue,
    Color.black,
    Color.darkGray,
    Color.gray,
    Color.lightGray,
    Color.white
];

type RayCastData = {
    pointer: Entity;
    previewSphere: Entity;
    aimPosition: Vector3;
};

function start() {
    Controller.subscribe("rightTrigger", "Pressed", triggerPressed);
    Controller.subscribe("rightTrigger", "Update", update);
    Controller.subscribe("rightTrigger", "Released", triggerReleased);
    Events.onPhysicsUpdate(updateAim);
}

function triggerPressed() {
    drawRayCast(
        rightRayCastData,
        Player.rightHand
    );

    startTime = Date.now();
    rightHolding = true;

    diameter = 0.1;
    spawnSphere();
}

function triggerReleased() {
    rightHolding = false;

    if (mySphere) {
        mySphere.changeType("Physics");
        mySphere.collider.createSphere(0.5);
    }
}

function update() {
    if (rightHolding && mySphere) {
        const elapsedTime = Date.now() - startTime;
        const elapsedSeconds = elapsedTime / 1000;

        diameter = 0.1 + elapsedSeconds * 0.5;

        mySphere.scale = new Vector3(
            diameter,
            diameter,
            diameter
        );
    }
}

const rightRayCastData: RayCastData = {
    aimPosition: Vector3.zero,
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

const leftRayCastData: RayCastData = {
    aimPosition: Vector3.zero,
    pointer: spawnPrimitive.cube(
        new Vector3(0, -10, 0),
        Vector3.one,
        Quaternion.one,
        Color.red,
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
        Color.red,
        0.35,
        "None",
        "Empty",
        undefined
    )
};

let mode = 0;

function drawRayCast(
    perHandData: RayCastData,
    hand: typeof Player.rightHand
) {
const handPos =
    hand.position.get() ?? Vector3.zero;

const handForward =
    hand.forward.get() ?? Vector3.zero;

    const rayHit = Raycast.directional(
        handPos,
        handForward,
        3.5,
        { getEntity: true }
    );
let hitEntity: Entity | undefined;

if (rayHit) {
    hitEntity = rayHit.entity;
}
    let rayDistance = 3.5;

if (rayHit) {
    perHandData.aimPosition = rayHit.pos;
    rayDistance = rayHit.distance;
} else {
    perHandData.aimPosition =
        handPos.add(handForward.multiply(3.5));
}

   const rayMidpoint = handPos.lerp(
    perHandData.aimPosition,
    0.5
);

    perHandData.pointer.pos = rayMidpoint;

    // Make ray extend from the hand to the target
    perHandData.pointer.scale = new Vector3(
        0.001,
        0.005,
        rayDistance
    );

    perHandData.pointer.rot =
        Quaternion.lookAt(handForward, Vector3.up);

    perHandData.previewSphere.pos =
      perHandData.aimPosition;

    return hitEntity;
}

function updateAim() {
    drawRayCast(
        rightRayCastData,
        Player.rightHand
    );

    drawRayCast(
        leftRayCastData,
        Player.leftHand
    );
}

// Sphere
function spawnSphere() {
    mySphere = spawnPrimitive.sphere(
        16,
        12,
        rightRayCastData.aimPosition,
        diameter,
        Quaternion.one,
        Color.blue,
        1,
        "None",
        "Animated",
        undefined
    );
}
