
import { Vector3 } from "../Yuu API/Basic Types/Vector3";
import { Player } from "../Yuu API/Player";
import { drawRayCast, rightRayCastData } from "./RaySystem";
import {
  getTrackedShape,
  restoreShapePhysics,
} from "./ShapeSystem";
import { Entity } from "../Yuu API/Entity/Entity";

let grabbedShape: Entity | undefined;

let grabDistance = 0;
let grabOffset = Vector3.zero;

let previousTargetPosition = Vector3.zero;
let handVelocity = Vector3.zero;
let previousTime = 0;

// RIGHT GRIP PRESSED
export function grabPressed() {
  const hitEntity = drawRayCast(
    rightRayCastData,
    Player.rightHand,
  );

  const shape = getTrackedShape(hitEntity);

  if (!shape) return;

  grabbedShape = shape;

  const handPosition =
    Player.rightHand.position.get() ?? Vector3.zero;

  // Remember how far along the ray the shape was grabbed.
  grabDistance = rightRayCastData.distance;

  // Preserve the shape's position relative to the ray hit.
  grabOffset = shape.pos.subtract(
    rightRayCastData.aimPosition,
  );

  previousTargetPosition = shape.pos;
  previousTime = Date.now();
  handVelocity = Vector3.zero;

  grabbedShape.changeType("Animated");
}

// RIGHT GRIP HELD
export function updateGrab() {
  if (!grabbedShape) return;

  const handPosition =
    Player.rightHand.position.get() ?? Vector3.zero;

  const handForward =
    Player.rightHand.forward.get() ?? Vector3.zero;

  // Calculate the position along the controller's ray.
  const rayPosition = handPosition.add(
    handForward.multiply(grabDistance),
  );

  // Preserve the original grab offset.
  const targetPosition = rayPosition.add(grabOffset);

  grabbedShape.pos = targetPosition;

  // Calculate movement velocity for throwing.
  const currentTime = Date.now();
  const elapsed = currentTime - previousTime;

  if (elapsed > 0) {
    handVelocity = targetPosition
      .subtract(previousTargetPosition)
      .multiply(1000 / elapsed);
  }

  previousTargetPosition = targetPosition;
  previousTime = currentTime;
}

// RIGHT GRIP RELEASED
export function grabReleased() {
  if (!grabbedShape) return;

  const shape = grabbedShape;
  grabbedShape = undefined;

  restoreShapePhysics(shape);

  shape.velocity.set(handVelocity);

  handVelocity = Vector3.zero;
}
