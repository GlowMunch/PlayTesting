
import { Vector3 } from "../Yuu API/Basic Types/Vector3";
import { Player } from "../Yuu API/Player";
import { drawRayCast, rightRayCastData } from "./RaySystem";
import {
  getTrackedShape,
  restoreShapePhysics,
} from "./ShapeSystem";
import { Entity } from "../Yuu API/Entity/Entity";

let grabbedShape: Entity | undefined;

let handOffset = Vector3.zero;
let previousHandPosition = Vector3.zero;
let handVelocity = Vector3.zero;
let previousTime = 0;

// RIGHT GRIP PRESSED
export function grabPressed() {
  // Find what the right-hand ray is pointing at.
  const hitEntity = drawRayCast(
    rightRayCastData,
    Player.rightHand,
  );

  // Only allow shapes created by our system.
  const shape = getTrackedShape(hitEntity);

  if (!shape) return;

  grabbedShape = shape;

  const handPosition =
    Player.rightHand.position.get() ?? Vector3.zero;

  // Keep the shape at its current distance from the hand.
  handOffset = shape.pos.subtract(handPosition);

  previousHandPosition = handPosition;
  previousTime = Date.now();
  handVelocity = Vector3.zero;

  // Temporarily disable physics while moving it.
  grabbedShape.changeType("Animated");
}

// RIGHT GRIP HELD
export function updateGrab() {
  if (!grabbedShape) return;

  const handPosition =
    Player.rightHand.position.get() ?? Vector3.zero;

  const currentTime = Date.now();
  const elapsed = currentTime - previousTime;

  // Follow the controller while preserving the offset.
  grabbedShape.pos = handPosition.add(handOffset);

  // Estimate hand velocity for throwing.
  if (elapsed > 0) {
    const movement = handPosition.subtract(
      previousHandPosition,
    );

    handVelocity = movement.multiply(1000 / elapsed);
  }

  previousHandPosition = handPosition;
  previousTime = currentTime;
}

// RIGHT GRIP RELEASED
export function grabReleased() {
  if (!grabbedShape) return;

  const shape = grabbedShape;

  grabbedShape = undefined;

  // Restore its physics and collider.
  restoreShapePhysics(shape);

  // Give it the hand's movement velocity.
  shape.velocity.set(handVelocity);

  handVelocity = Vector3.zero;
}
