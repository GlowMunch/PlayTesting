// import { Vector3 } from "./Yuu API/Basic Types/Vector3";
// import { Quaternion } from "./Yuu API/Basic Types/Quaternion";
// import { Color } from "./Yuu API/Basic Types/Color";
// import { Player } from "./Yuu API/Player";
// import { Controller } from "./Yuu API/Controller";
// import { spawnPrimitive } from "./Yuu API/SpawnPrimitive";
// import { registerStart } from "./Yuu API/RegisterStart";
// import { Raycast } from "./Yuu API/Raycast";
// import { Entity } from "./Yuu API/Entity/Entity";
// // import { entityRayClick_Data } from "./Yuu API/EntityRayClick_Data";
// import { Events } from "./Yuu API/Events";
// import {
//   getSelectedShape,
//   getShapeForButton,
//   ShapeType,
//   setSelectedShape,
// } from "./ShapeSelection";

// registerStart(start);

// let rightStartTime = 0;
// let leftStartTime = 0;
// let diameter = 0.1;
// let rightHolding = false;
// let mySphere: Entity | undefined;
// let leftHolding = false;

// let myShape: Entity | undefined;
// let myShapeType: ShapeType = "Sphere";
// let rightTarget: Entity | undefined;
// let leftTarget: Entity | undefined;
// let shapes: Entity[] = [];

// // let rightAimPosition = Vector3.zero;
// // let leftAimPosition = Vector3.zero;

// // let spheres: Entity[] = [];

// let rightStartScale = Vector3.one;
// let leftStartScale = Vector3.one;
// let mode = 0;

// function start() {
//   Controller.subscribe("rightTrigger", "Pressed", triggerPressed);
//   Controller.subscribe("rightTrigger", "Update", update);
//   Controller.subscribe("rightTrigger", "Released", triggerReleased);
//   Controller.subscribe("leftTrigger", "Pressed", leftTriggerPressed);
//   Controller.subscribe("leftTrigger", "Update", update);
//   Controller.subscribe("leftTrigger", "Released", leftTriggerReleased);
//   Events.onPhysicsUpdate(updateAim);
// }

// type RayCastData = {
//   pointer: Entity;
//   previewSphere: Entity;
//   aimPosition: Vector3;
// };

// const rightRayCastData: RayCastData = {
//   aimPosition: Vector3.zero,
//   pointer: spawnPrimitive.cube(
//     new Vector3(0, -10, 0),
//     Vector3.one,
//     Quaternion.one,
//     Color.blue,
//     0.5,
//     false,
//     "Empty",
//     undefined,
//   ),

//   previewSphere: spawnPrimitive.sphere(
//     16,
//     12,
//     new Vector3(0, -10, 0),
//     0.05,
//     Quaternion.one,
//     Color.blue,
//     0.35,
//     "None",
//     "Empty",
//     undefined,
//   ),
// };

// const leftRayCastData: RayCastData = {
//   aimPosition: Vector3.zero,
//   pointer: spawnPrimitive.cube(
//     new Vector3(0, -10, 0),
//     Vector3.one,
//     Quaternion.one,
//     Color.red,
//     0.5,
//     false,
//     "Empty",
//     undefined,
//   ),

//   previewSphere: spawnPrimitive.sphere(
//     16,
//     12,
//     new Vector3(0, -10, 0),
//     0.1,
//     Quaternion.one,
//     Color.red,
//     0.35,
//     "None",
//     "Empty",
//     undefined,
//   ),
// };

// function triggerPressed() {
//   const hitEntity = drawRayCast(rightRayCastData, Player.rightHand);

//   // Check whether the ray is touching a wrist menu button
//   const buttonShape = getShapeForButton(hitEntity);

//   if (buttonShape) {
//     setSelectedShape(buttonShape);
//     console.log("Selected shape:", buttonShape);
//     return;
//   }

//   rightStartTime = Date.now();
//   rightHolding = true;

//   myShape = undefined;
//   rightTarget = undefined;

//   const existingShape = hitEntity
//     ? shapes.find((shape) => shape.nodeID === hitEntity.nodeID)
//     : undefined;

//   if (existingShape) {
//     rightTarget = existingShape;
//     rightStartScale = existingShape.scale;
//     console.log("Enlarging existing shape:", existingShape.nodeID);
//   } else {
//     diameter = 0.1;
//     myShapeType = getSelectedShape();

//     const newShape = spawnShape();
//     rightStartScale = newShape.scale;
//     console.log("Spawned:", myShapeType);
//   }
// }

// function triggerReleased() {
//   rightHolding = false;

//   if (myShape) {
//     myShape.changeType("Physics");

//     if (myShapeType === "Sphere") {
//       myShape.collider.createSphere(0.5);
//     } else if (myShapeType === "Cube") {
//       myShape.collider.createBox(Vector3.one);
//     } else if (myShapeType === "Cone" && myShape.mesh.nodeID) {
//       myShape.collider.createFromMeshNode(myShape.mesh.nodeID, "Convex");
//     }

//     myShape = undefined;
//   }

//   rightTarget = undefined;
// }

// function leftTriggerPressed() {
//   const hitEntity = drawRayCast(leftRayCastData, Player.leftHand);

//   const existingShape = hitEntity
//     ? shapes.find((shape) => shape.nodeID === hitEntity.nodeID)
//     : undefined;

//   if (existingShape) {
//     leftTarget = existingShape;
//     leftStartScale = existingShape.scale;
//     leftStartTime = Date.now();
//     leftHolding = true;
//     console.log("Shrinking existing sphere:", existingShape.nodeID);
//   } else {
//     leftTarget = undefined;
//     leftHolding = false;
//   }
// }

// function leftTriggerReleased() {
//   leftHolding = false;
//   leftTarget = undefined;
// }

// function update() {
//   const rightElapsed = (Date.now() - rightStartTime) / 1000;
//   const leftElapsed = (Date.now() - leftStartTime) / 1000;

//   const growth = rightElapsed * 0.5;
//   const shrink = leftElapsed * 0.5;

//   if (rightHolding) {
//     const target: Entity | undefined = rightTarget ?? myShape;

//     if (target) {
//       target.scale = new Vector3(
//         rightStartScale.x + growth,
//         rightStartScale.y + growth,
//         rightStartScale.z + growth,
//       );
//     }

//     if (myShape && !rightTarget) {
//       myShape.pos = rightRayCastData.aimPosition;
//     }
//   }

//   if (leftHolding && leftTarget) {
//     leftTarget.scale = new Vector3(
//       Math.max(0.05, leftStartScale.x - shrink),
//       Math.max(0.05, leftStartScale.y - shrink),
//       Math.max(0.05, leftStartScale.z - shrink),
//     );
//   }
// }

// function drawRayCast(perHandData: RayCastData, hand: typeof Player.rightHand) {
//   const handPos = hand.position.get() ?? Vector3.zero;

//   const handForward = hand.forward.get() ?? Vector3.zero;

//   const rayHit = Raycast.directional(handPos, handForward, 3.5, {
//     getEntity: true,
//   });

//   let rayDistance = 3.5;
//   let hitEntity: Entity | undefined;

//   if (rayHit) {
//     hitEntity = rayHit.entity;
//   }

//   if (rayHit) {
//     perHandData.aimPosition = rayHit.pos;
//     rayDistance = rayHit.distance;
//   } else {
//     perHandData.aimPosition = handPos.add(handForward.multiply(3.5));
//   }

//   const rayMidpoint = handPos.lerp(perHandData.aimPosition, 0.5);

//   perHandData.pointer.pos = rayMidpoint;

//   perHandData.pointer.scale = new Vector3(0.001, 0.005, rayDistance);

//   perHandData.pointer.rot = Quaternion.lookAt(handForward, Vector3.up);

//   perHandData.previewSphere.pos = perHandData.aimPosition;

//   return hitEntity;
// }

// function updateAim() {
//   drawRayCast(rightRayCastData, Player.rightHand);

//   drawRayCast(leftRayCastData, Player.leftHand);

//   if (rightHolding && myShape && !rightTarget) {
//     myShape.pos = rightRayCastData.aimPosition;
//   }
// }

// function spawnShape(): Entity {
//   const shapeType = getSelectedShape();
//   const position = rightRayCastData.aimPosition;

//   let shape: Entity;

//   if (shapeType === "Sphere") {
//     shape = spawnPrimitive.sphere(
//       16,
//       12,
//       position,
//       diameter,
//       Quaternion.one,
//       Color.blue,
//       1,
//       "None",
//       "Animated",
//       undefined,
//     );
//   } else if (shapeType === "Cone") {
//     shape = spawnPrimitive.cone(
//       16,
//       position,
//       diameter,
//       Quaternion.one,
//       Color.blue,
//       1,
//       "None",
//       "Animated",
//       undefined,
//     );
//   } else {
//     shape = spawnPrimitive.cube(
//       position,
//       new Vector3(diameter, diameter, diameter),
//       Quaternion.one,
//       Color.blue,
//       1,
//       false,
//       "Animated",
//       undefined,
//     );
//   }

//   shapes.push(shape);
//   myShape = shape;

//   return shape;
// }
