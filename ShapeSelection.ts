// import { Entity } from "./Yuu API/Entity/Entity";

// export type ShapeType = "Sphere" | "Cone" | "Cube";

// let selectedShape: ShapeType = "Sphere";

// const buttonShapes = new Map<number, ShapeType>();

// export function setSelectedShape(shape: ShapeType) {
//   selectedShape = shape;
// }

// export function getSelectedShape(): ShapeType {
//   return selectedShape;
// }

// export function registerShapeButton(shape: ShapeType, button: Entity) {
//   if (button.nodeID !== undefined) {
//     buttonShapes.set(button.nodeID, shape);
//   }
// }

// export function getShapeForButton(
//   entity: Entity | undefined,
// ): ShapeType | undefined {
//   if (!entity || entity.nodeID === undefined) return undefined;
//   return buttonShapes.get(entity.nodeID);
// }
