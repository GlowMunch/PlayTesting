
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
let rightStartScale = Vector3.one;
let leftStartScale = Vector3.one;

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
    Controller.subscribe("leftTrigger", "Pressed", leftTriggerPressed);
    Controller.subscribe("leftTrigger", "Update", update);
    Controller.subscribe("leftTrigger", "Released", leftTriggerReleased);
    Events.onPhysicsUpdate(updateAim);

}

// function triggerPressed() {
//     const hitEntity = drawRayCast(
//         rightRayCastData,
//         Player.rightHand
//     );

//     startTime = Date.now();
//     rightHolding = true;

//     if (hitEntity && spheres.includes(hitEntity)) {
//         rightTarget = hitEntity;
//         rightStartScale = hitEntity.scale;
//         mySphere = undefined;
//     } else {
//         rightTarget = undefined;
//         diameter = 0.1;
//         spawnSphere();

//         if (mySphere) {
//             rightStartScale = mySphere.scale;
//         }
//     }
// }

// function triggerPressed() {
//     const hitEntity = drawRayCast(
//         rightRayCastData,
//         Player.rightHand
//     );

//     if (hitEntity) {
//         console.log("Ray hit:", hitEntity);
//         console.log("Is one of our spheres:", spheres.includes(hitEntity));
//     } else {
//         console.log("Ray hit nothing");
//     }

//     startTime = Date.now();
//     rightHolding = true;

//     if (hitEntity && spheres.includes(hitEntity)) {
//         rightTarget = hitEntity;
//         rightStartScale = hitEntity.scale;
//         mySphere = undefined;
//     } else {
//         rightTarget = undefined;
//         diameter = 0.1;
//         spawnSphere();

//         if (mySphere) {
//             rightStartScale = mySphere.scale;
//         }
//     }
// }

function triggerPressed() {
    const hitEntity = drawRayCast(
        rightRayCastData,
        Player.rightHand
    );

    if (hitEntity) {
        console.log("Hit entity:", hitEntity);
        console.log("Known spheres:", spheres);
    } else {
        console.log("Ray hit nothing");
    }

    startTime = Date.now();
    rightHolding = true;
}

function triggerReleased() {
    rightHolding = false;

    if (mySphere) {
        mySphere.changeType("Physics");
        mySphere.collider.createSphere(0.5);
        mySphere = undefined;
    }

    rightTarget = undefined;
}

function leftTriggerPressed() {
    const hitEntity = drawRayCast(
        leftRayCastData,
        Player.leftHand
    );

    if (hitEntity && spheres.includes(hitEntity)) {
        leftTarget = hitEntity;
        leftStartScale = hitEntity.scale;
        startTime = Date.now();
        leftHolding = true;
    } else {
        leftTarget = undefined;
        leftHolding = false;
    }
}

function leftTriggerReleased() {
    leftHolding = false;
    leftTarget = undefined;
}

function update() {
    const elapsedSeconds =
        (Date.now() - startTime) / 1000;

    const growth = elapsedSeconds * 0.5;

    if (rightHolding) {
        const target = rightTarget ?? mySphere;

        if (target) {
            target.scale = new Vector3(
                rightStartScale.x + growth,
                rightStartScale.y + growth,
                rightStartScale.z + growth
            );
        }
    }

    if (leftHolding && leftTarget) {
        const shrink = elapsedSeconds * 0.5;

        leftTarget.scale = new Vector3(
            Math.max(0.05, leftStartScale.x - shrink),
            Math.max(0.05, leftStartScale.y - shrink),
            Math.max(0.05, leftStartScale.z - shrink)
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

    if (rightHolding && mySphere) {
        mySphere.pos = rightRayCastData.aimPosition;
    }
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

    spheres.push(mySphere);
}
