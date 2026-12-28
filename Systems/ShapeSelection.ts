import { Entity } from "../Yuu API/Entity/Entity";

export type ShapeType = "Sphere" | "Cone" | "Cube";

let selectedShape: ShapeType = "Sphere";

const buttonShapes = new Map<number, ShapeType>();

export function setSelectedShape(shape: ShapeType) {
  selectedShape = shape;
}

export function getSelectedShape(): ShapeType {
  return selectedShape;
}

