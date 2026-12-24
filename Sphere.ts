import { Vector3 } from "./Yuu API/Basic Types/Vector3";
import { Quaternion } from "./Yuu API/Basic Types/Quaternion";
import { Color } from "./Yuu API/Basic Types/Color";
import { Player } from "./Yuu API/Player";
import { Controller } from "./Yuu API/Controller";
import { spawnPrimitive } from "./Yuu API/SpawnPrimitive";
import { registerStart } from "./Yuu API/RegisterStart";
import { Raycast } from "./Yuu API/Raycast";
import { Entity } from "./Yuu API/Entity/Entity";
// import { entityRayClick_Data } from "./Yuu API/EntityRayClick_Data";
import { Events } from "./Yuu API/Events";

registerStart(start);

let rightStartTime = 0;
let leftStartTime = 0;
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
let mode = 0;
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
  Color.white,
];

function start() {
  Controller.subscribe("rightTrigger", "Pressed", triggerPressed);
  Controller.subscribe("rightTrigger", "Update", update);
  Controller.subscribe("rightTrigger", "Released", triggerReleased);
  Controller.subscribe("leftTrigger", "Pressed", leftTriggerPressed);
  Controller.subscribe("leftTrigger", "Update", update);
  Controller.subscribe("leftTrigger", "Released", leftTriggerReleased);
  Events.onPhysicsUpdate(updateAim);
}

type RayCastData = {
  pointer: Entity;
  previewSphere: Entity;
  aimPosition: Vector3;
};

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
    undefined,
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
    undefined,
  ),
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
    undefined,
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
    undefined,
  ),
};

// function triggerPressed() {
//   const hitEntity = drawRayCast(rightRayCastData, Player.rightHand);

//   rightStartTime = Date.now();
//   rightHolding = true;

//   mySphere = undefined;
//   rightTarget = undefined;

//   if (hitEntity && spheres.includes(hitEntity)) {
//     // Existing sphere: enlarge it
//     rightTarget = hitEntity;
//     rightStartScale = hitEntity.scale;

//     console.log("Enlarging existing sphere:", hitEntity.nodeID);
//   } else {
//     diameter = 0.1;

//     const newSphere: Entity = spawnSphere();

//     rightStartScale = newSphere.scale;

//     console.log("Spawned new sphere:", newSphere.nodeID);
//   }
// };

//Debugging-START
function triggerPressed() {
  const hitEntity = drawRayCast(rightRayCastData, Player.rightHand);

  rightStartTime = Date.now();
  rightHolding = true;

  mySphere = undefined;
  rightTarget = undefined;

  console.log("===== RIGHT RAYCAST =====");

  if (hitEntity) {
    console.log("Hit entity:", hitEntity);
    console.log("Hit nodeID:", hitEntity.nodeID);
    console.log("Hit uniqueID:", hitEntity.uniqueID);
    console.log("Hit type:", hitEntity.type);
    console.log("Number of spheres:", spheres.length);

    for (let i = 0; i < spheres.length; i++) {
      console.log("Stored sphere nodeID:", spheres[i].nodeID);
      console.log("Same reference:", spheres[i] === hitEntity);
      console.log("Same nodeID:", spheres[i].nodeID === hitEntity.nodeID);
    }
  } else {
    console.log("Raycast hit nothing!");

    diameter = 0.1;
    const newSphere: Entity = spawnSphere();
    rightStartScale = newSphere.scale;

    console.log("Spawned new sphere:", newSphere.nodeID);
  }

  console.log("=========================");
};
//END

function triggerReleased() {
  rightHolding = false;

  if (mySphere) {
    console.log("===== SPHERE RELEASE =====");

    console.log("BEFORE PHYSICS:", mySphere.nodeID);

    mySphere.changeType("Physics");

    console.log("AFTER PHYSICS:", mySphere.nodeID);

    mySphere.collider.createSphere(0.5);

    console.log("AFTER COLLIDER:", mySphere.collider.nodeID);

    console.log("SPHERE STORED:", spheres.includes(mySphere));

    console.log("==========================");
    
    console.log("SPHERE ENTITY NODE ID:", mySphere.nodeID);
    console.log("SPHERE COLLIDER NODE ID:", mySphere.collider.nodeID);

    mySphere = undefined;
  }

  rightTarget = undefined;
};

function leftTriggerPressed() {
  const hitEntity = drawRayCast(leftRayCastData, Player.leftHand);

  // FOR DEBUGGING - START
  const existingSphere = hitEntity
    ? spheres.find((s) => s.nodeID === hitEntity.nodeID)
    : undefined;

  if (existingSphere) {
    leftTarget = existingSphere;
    leftStartScale = existingSphere.scale;
    leftStartTime = Date.now();
    leftHolding = true;

    console.log("Shrinking sphere:", existingSphere.nodeID);
  } else {
    leftTarget = undefined;
    leftHolding = false;
  }
  //END

  //ADD THIS BACK
  // if (hitEntity && spheres.includes(hitEntity)) {
  //   leftTarget = hitEntity;
  //   leftStartScale = hitEntity.scale;
  //   leftStartTime = Date.now();
  //   leftHolding = true;
  // } else {
  //   leftTarget = undefined;
  //   leftHolding = false;
  // }
}

function leftTriggerReleased() {
  leftHolding = false;
  leftTarget = undefined;
}

function update() {
  const rightElapsed = (Date.now() - rightStartTime) / 1000;
  const leftElapsed = (Date.now() - leftStartTime) / 1000;

  const growth = rightElapsed * 0.5;
  const shrink = leftElapsed * 0.5;

  if (rightHolding) {
    const target: Entity | undefined = rightTarget ?? mySphere;

    if (target) {
      target.scale = new Vector3(
        rightStartScale.x + growth,
        rightStartScale.y + growth,
        rightStartScale.z + growth,
      );
    }

    if (mySphere && !rightTarget) {
      mySphere.pos = rightRayCastData.aimPosition;
    }
  }

  if (leftHolding && leftTarget) {
    leftTarget.scale = new Vector3(
      Math.max(0.05, leftStartScale.x - shrink),
      Math.max(0.05, leftStartScale.y - shrink),
      Math.max(0.05, leftStartScale.z - shrink),
    );
  }
}

function drawRayCast(perHandData: RayCastData, hand: typeof Player.rightHand) {
  const handPos = hand.position.get() ?? Vector3.zero;

  const handForward = hand.forward.get() ?? Vector3.zero;

  const rayHit = Raycast.directional(handPos, handForward, 3.5, {
    getEntity: true,
  });

  if (rayHit) {
    console.log("RAY HIT!");
    console.log("Hit position:", rayHit.pos);
    console.log("Hit entity:", rayHit.entity);
    console.log("Hit nodeID:", rayHit.entity?.nodeID);
  }

  let hitEntity: Entity | undefined;

  if (rayHit) {
    hitEntity = rayHit.entity;
  }

  let rayDistance = 3.5;

  if (rayHit) {
    perHandData.aimPosition = rayHit.pos;
    rayDistance = rayHit.distance;
  } else {
    perHandData.aimPosition = handPos.add(handForward.multiply(3.5));
  }

  const rayMidpoint = handPos.lerp(perHandData.aimPosition, 0.5);

  perHandData.pointer.pos = rayMidpoint;

  perHandData.pointer.scale = new Vector3(0.001, 0.005, rayDistance);

  perHandData.pointer.rot = Quaternion.lookAt(handForward, Vector3.up);

  perHandData.previewSphere.pos = perHandData.aimPosition;

  return hitEntity;
}

function updateAim() {
  drawRayCast(rightRayCastData, Player.rightHand);

  drawRayCast(leftRayCastData, Player.leftHand);

  if (rightHolding && mySphere && !rightTarget) {
    mySphere.pos = rightRayCastData.aimPosition;
  }
}

// Sphere
function spawnSphere(): Entity {
  const sphere = spawnPrimitive.sphere(
    16,
    12,
    rightRayCastData.aimPosition,
    diameter,
    Quaternion.one,
    Color.blue,
    1,
    "None",
    "Animated",
    undefined,
  );

  spheres.push(sphere);
  mySphere = sphere;

  return sphere;
}
