import { Vector3 } from "../Yuu API/Basic Types/Vector3";
import { Quaternion } from "../Yuu API/Basic Types/Quaternion";
import { Color } from "../Yuu API/Basic Types/Color";
import { getSelectedColorValue } from "./ColorSelection";
import { Player } from "../Yuu API/Player";
import { spawnPrimitive } from "../Yuu API/SpawnPrimitive";
import { Entity } from "../Yuu API/Entity/Entity";
import { isWristMenuEntity } from "./WristMenu";
import { getSelectedShape, ShapeType } from "./ShapeSelection";
import { drawRayCast, rightRayCastData, leftRayCastData } from "./RaySystem";

let selectingMenuButton = false;
let rightStartTime = 0;
let leftStartTime = 0;
let rightHolding = false;
let leftHolding = false;
let myShape: Entity | undefined;
let myShapeType: ShapeType = "Sphere";
let rightTarget: Entity | undefined;
let leftTarget: Entity | undefined;
let shapes: Entity[] = [];
const shapeTypes = new Map<Entity, ShapeType>();
let rightStartScale = Vector3.one;
let leftStartScale = Vector3.one;

// CREATE A SHAPE
function spawnShape(): Entity {
  const shapeType = myShapeType;
  const position = rightRayCastData.aimPosition;

  let shape: Entity;

  if (shapeType === "Sphere") {
    shape = spawnPrimitive.sphere(
      16,
      12,
      position,
      0.1,
      Quaternion.one,
      getSelectedColorValue(),
      1,
      "None",
      "Animated",
      undefined,
    );
  } else if (shapeType === "Cone") {
    shape = spawnPrimitive.cone(
      16,
      position,
      0.1,
      Quaternion.one,
      getSelectedColorValue(),
      1,
      "None",
      "Animated",
      undefined,
    );
  } else {
    shape = spawnPrimitive.cube(
      position,
      new Vector3(0.1, 0.1, 0.1),
      Quaternion.one,
      getSelectedColorValue(),
      1,
      false,
      "Animated",
      undefined,
    );
  }

  shapes.push(shape);
  shapeTypes.set(shape, shapeType);
  myShape = shape;

  return shape;
}

// RIGHT TRIGGER PRESSED
export function triggerPressed() {
  selectingMenuButton = false;

  const hitEntity = drawRayCast(rightRayCastData, Player.rightHand);

  // The UI menu handles its own button clicks.
  if (isWristMenuEntity(hitEntity)) {
    selectingMenuButton = true;
    rightHolding = false;
    rightTarget = undefined;
    myShape = undefined;
    return;
  }

  rightStartTime = Date.now();
  rightHolding = true;

  myShape = undefined;
  rightTarget = undefined;

  const existingShape = hitEntity
    ? shapes.find((shape) => shape.nodeID === hitEntity.nodeID)
    : undefined;

  if (existingShape) {
    rightTarget = existingShape;
    rightStartScale = existingShape.scale;
  } else {
    myShapeType = getSelectedShape();

    const newShape = spawnShape();
    rightStartScale = newShape.scale;
  }
}

// RIGHT TRIGGER RELEASED
export function triggerReleased() {
  if (selectingMenuButton) {
    selectingMenuButton = false;
    return;
  }

  rightHolding = false;

  if (myShape) {
    myShape.changeType("Physics");

    if (myShapeType === "Sphere") {
      myShape.collider.createSphere(0.5);
    } else if (myShapeType === "Cube") {
      myShape.collider.createBox(Vector3.one);
    } else if (myShapeType === "Cone" && myShape.mesh.nodeID) {
      myShape.collider.createFromMeshNode(myShape.mesh.nodeID, "Convex");
    }

    myShape = undefined;
  }

  rightTarget = undefined;
}

// LEFT TRIGGER PRESSED
export function leftTriggerPressed() {
  const hitEntity = drawRayCast(leftRayCastData, Player.leftHand);

  const existingShape = hitEntity
    ? shapes.find((shape) => shape.nodeID === hitEntity.nodeID)
    : undefined;

  if (existingShape) {
    leftTarget = existingShape;
    leftStartScale = existingShape.scale;
    leftStartTime = Date.now();
    leftHolding = true;
  } else {
    leftTarget = undefined;
    leftHolding = false;
  }
}

// LEFT TRIGGER RELEASED
export function leftTriggerReleased() {
  leftHolding = false;
  leftTarget = undefined;
}

// UPDATE GROWTH AND SHRINKING
export function updateShape() {
  if (selectingMenuButton) return;

  const rightElapsed = (Date.now() - rightStartTime) / 1000;

  const leftElapsed = (Date.now() - leftStartTime) / 1000;

  const growth = rightElapsed * 0.5;
  const shrink = leftElapsed * 0.5;

  // Right trigger: grow shape
  if (rightHolding) {
    const target = rightTarget ?? myShape;

    if (target) {
      target.scale = new Vector3(
        rightStartScale.x + growth,
        rightStartScale.y + growth,
        rightStartScale.z + growth,
      );
    }

    // Follow the right-hand ray while creating.
    if (myShape && !rightTarget) {
      myShape.pos = rightRayCastData.aimPosition;
    }
  }

  // Left trigger: shrink shape
  if (leftHolding && leftTarget) {
    leftTarget.scale = new Vector3(
      Math.max(0.05, leftStartScale.x - shrink),
      Math.max(0.05, leftStartScale.y - shrink),
      Math.max(0.05, leftStartScale.z - shrink),
    );
  }
}
// Find one of our own shapes using its nodeID.
export function getTrackedShape(
  hitEntity: Entity | undefined,
): Entity | undefined {
  if (!hitEntity) return undefined;

  return shapes.find((shape) => shape.nodeID === hitEntity.nodeID);
}

// Restore physics after a shape has been grabbed.
export function restoreShapePhysics(shape: Entity) {
  const shapeType = shapeTypes.get(shape);
  if (!shapeType) return;

  shape.changeType("Physics");

  if (shapeType === "Sphere") {
    shape.collider.createSphere(0.5);
  } else if (shapeType === "Cube") {
    shape.collider.createBox(Vector3.one);
  } else if (shapeType === "Cone" && shape.mesh.nodeID) {
    shape.collider.createFromMeshNode(shape.mesh.nodeID, "Convex");
  }
}
