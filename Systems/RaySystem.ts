import { Vector3 } from "../Yuu API/Basic Types/Vector3";
import { Quaternion } from "../Yuu API/Basic Types/Quaternion";
import { Color } from "../Yuu API/Basic Types/Color";
import { Player } from "../Yuu API/Player";
import { spawnPrimitive } from "../Yuu API/SpawnPrimitive";
import { registerStart } from "../Yuu API/RegisterStart";
import { Raycast } from "../Yuu API/Raycast";
import { Entity } from "../Yuu API/Entity/Entity";
import { Events } from "../Yuu API/Events";

registerStart(start);

export type RayCastData = {
  pointer: Entity;
  previewSphere: Entity;
  aimPosition: Vector3;
  distance: number;
};

export const rightRayCastData: RayCastData = {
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
    16, 12,
    new Vector3(0, -10, 0),
    0.05,
    Quaternion.one,
    Color.blue,
    0.35,
    "None",
    "Empty",
    undefined,
  ),
  distance: 3.5,
};

export const leftRayCastData: RayCastData = {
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
    16, 12,
    new Vector3(0, -10, 0),
    0.1,
    Quaternion.one,
    Color.red,
    0.35,
    "None",
    "Empty",
    undefined,
  ),
  distance: 3.5,
};

function start() {
  Events.onPhysicsUpdate(updateAim);
}

export function drawRayCast(
  perHandData: RayCastData,
  hand: typeof Player.rightHand,
): Entity | undefined {
  const handPos = hand.position.get() ?? Vector3.zero;
  const handForward = hand.forward.get() ?? Vector3.zero;

  const rayHit = Raycast.directional(handPos, handForward, 3.5, {
    getEntity: true,
  });

  let rayDistance = 3.5;
  let hitEntity: Entity | undefined;

  if (rayHit) {
    hitEntity = rayHit.entity;
    perHandData.aimPosition = rayHit.pos;
    rayDistance = rayHit.distance;
  } else {
    perHandData.aimPosition = handPos.add(
      handForward.multiply(3.5),
    );
  }

  const rayMidpoint = handPos.lerp(
    perHandData.aimPosition,
    0.5,
  );
  perHandData.distance = rayDistance;
  perHandData.pointer.pos = rayMidpoint;
  perHandData.pointer.scale = new Vector3(
    0.001,
    0.005,
    rayDistance,
  );
  perHandData.pointer.rot = Quaternion.lookAt(
    handForward,
    Vector3.up,
  );

  perHandData.previewSphere.pos = perHandData.aimPosition;

  return hitEntity;
}

function updateAim() {
  drawRayCast(rightRayCastData, Player.rightHand);
  drawRayCast(leftRayCastData, Player.leftHand);
}