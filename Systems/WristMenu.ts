import { Vector2 } from "../Yuu API/Basic Types/Vector2";
import { Vector3 } from "../Yuu API/Basic Types/Vector3";
import { Color } from "../Yuu API/Basic Types/Color";
import { Player } from "../Yuu API/Player";
import { Events } from "../Yuu API/Events";
import { registerStart } from "../Yuu API/RegisterStart";
import { Quaternion } from "../Yuu API/Basic Types/Quaternion";
import { setSelectedColor, ColorName, getSelectedColor } from "./ColorSelection";
import { Menu } from "../Yuu API/UI/Menu";
import { DefaultMenuStyles } from "../Yuu API/UI/DefaultMenuStyles";
import { setSelectedShape, ShapeType } from "./ShapeSelection";

registerStart(start);

let wristMenu: Menu | undefined;
let menuIsVisible = false;
let sphereLayer: ReturnType<Menu["createLayer"]>;
let coneLayer: ReturnType<Menu["createLayer"]>;
let cubeLayer: ReturnType<Menu["createLayer"]>;

const colorLayers = new Map<ColorName, ReturnType<Menu["createLayer"]>>();

const MENU_WIDTH = 600;
const MENU_HEIGHT = 500;
const selectedTint = new Color(0.65, 0.85, 1, 1);

function start() {
  // Change this theme if you prefer another DefaultMenuStyles option.
  const style = DefaultMenuStyles.sleek.getDark();

  wristMenu = new Menu(
    Vector3.zero,
    Quaternion.one,
    MENU_WIDTH,
    MENU_HEIGHT,
    style,
  );

  // Hide the close button; the left grip controls visibility.
  wristMenu.setCloseButtonVisibility(false);

  createTitle();

  sphereLayer = createShapeButton("Sphere", 0.2);
  coneLayer = createShapeButton("Cone", 0.5);
  cubeLayer = createShapeButton("Cube", 0.8);

  sphereLayer.click.onClick = () => selectShape("Sphere");
  coneLayer.click.onClick = () => selectShape("Cone");
  cubeLayer.click.onClick = () => selectShape("Cube");

  const colors: ColorName[] = ["Blue", "Red", "Green", "Yellow", "Purple"];

  colors.forEach((color, index) => {
    //0.1 is the starting position, index increases from 0 to 4, 0.2 is the spacing between each button.
    const horizontalPosition = 0.1 + index * 0.2;
    const layer = createColorButton(color, horizontalPosition);
    layer.click.onClick = () => setSelectedColor(color);
  });

  updateSelectedButton("Sphere");
  updateSelectedColorButton("Blue");

  wristMenu.entity.visible.set(false);
  wristMenu.entity.collidable.set(false);

  Events.onPhysicsUpdate(updateMenu);
}

function createTitle() {
  if (!wristMenu) return;

  const layer = wristMenu.createLayer("Title", false);
  const container = layer.containers[0];

  container.position = new Vector2(0.5, 0.2);
  container.scale = new Vector2(0.9, 0.12);
  container.text = "SHAPE & COLOR SELECTOR";

  layer.redraw();
}

function createShapeButton(shape: ShapeType, horizontalPosition: number) {
  if (!wristMenu) {
    throw new Error("Wrist menu has not been initialized.");
  }

  const layer = wristMenu.createLayer(shape, false);
  const container = layer.containers[0];
  const shapeButtonWidth = 0.2;

  container.position = new Vector2(horizontalPosition, 0.57);
  container.scale = new Vector2(shapeButtonWidth, (MENU_WIDTH * shapeButtonWidth) / MENU_HEIGHT);
  container.isContainerDrawn = true;

  // Remove the button text.
  container.text = undefined;

  // Draw a shape icon instead.
  container.customDrawFunctions.push((pos, element, style) => {
    const x = pos.x;
    const y = pos.y;
    const size = 35;

    if (shape === "Sphere") {
      element.draw.circle(pos, size, Color.blue);
    } else if (shape === "Cone") {
      element.draw.polygon(
        [
          new Vector2(x, y - size),
          new Vector2(x - size, y + size),
          new Vector2(x + size, y + size),
        ],
        [Color.blue],
      );
    } else if (shape === "Cube") {
      element.draw.polygon(
        [
          new Vector2(x, y - size),
          new Vector2(x + size, y - size / 2),
          new Vector2(x + size, y + size / 2),
          new Vector2(x, y + size),
          new Vector2(x - size, y + size / 2),
          new Vector2(x - size, y - size / 2),
        ],
        [Color.blue],
      );
    }
  });

  layer.click.isClickable = true;
  layer.redraw();

  return layer;
}

function createColorButton(color: ColorName, horizontalPosition: number) {
  if (!wristMenu) {
    throw new Error("Wrist menu has not been initialized.");
  }

  const layer = wristMenu.createLayer(color, false);
  const container = layer.containers[0];
  const colorButtonWidth = 0.15;

  container.position = new Vector2(horizontalPosition, 0.85);
  container.scale = new Vector2(colorButtonWidth, (MENU_WIDTH * colorButtonWidth) / MENU_HEIGHT);
  container.isContainerDrawn = true;

  container.customDrawFunctions.push((pos, element, style) => {
    element.draw.circle(pos, 25, getColorValue(color));
  });

  layer.click.isClickable = true;
  layer.redraw();
  colorLayers.set(color, layer);
  return layer;
}

function getColorValue(color: ColorName): Color {
   switch (color) {
      case "Blue":
        return Color.blue;

      case "Red":
        return Color.red;

      case "Green":
        return Color.green;

      case "Yellow":
        return Color.yellow;

      case "Purple":
        return Color.purple;

      default:
        return Color.blue;
    }
}

function selectShape(shape: ShapeType) {
  setSelectedShape(shape);
  updateSelectedButton(shape);
}

function selectColor(color: ColorName) {
  setSelectedColor(color);
  updateSelectedColorButton(color);
}

function updateSelectedColorButton(color: ColorName) {
  for (const[buttonColor, layer] of colorLayers) {
    layer.tint.set(buttonColor === color ? selectedTint : Color.white);
  }
}

function updateSelectedButton(shape: ShapeType) {
  sphereLayer.tint.set(shape === "Sphere" ? selectedTint : Color.white);

  coneLayer.tint.set(shape === "Cone" ? selectedTint : Color.white);

  cubeLayer.tint.set(shape === "Cube" ? selectedTint : Color.white);
}

function updateMenu() {
  if (!wristMenu || !menuIsVisible) return;

  const handPosition = Player.leftHand.position.get();
  const handRotation = Player.leftHand.rotation.get();
  const handUp = Player.leftHand.up.get();
  const handForward = Player.leftHand.forward.get();
  const handRight = Player.leftHand.right.get();

  if (!handPosition || !handRotation || !handUp || !handForward || !handRight) {
    return;
  }

  //Location of menu in relation to contoller
  const menuPosition = handPosition
    .add(handUp.multiply(0.125))
    .add(handForward.multiply(0.025))
    .add(handRight.multiply(-0.05));

  wristMenu.entity.pos = menuPosition;
  wristMenu.entity.rot = handRotation.multiply(
    Quaternion.fromEuler(new Vector3(0, 120, 0)),
  );
}

export function showMenu() {
  if (!wristMenu) return;

  menuIsVisible = true;
  wristMenu.entity.visible.set(true);
  wristMenu.entity.collidable.set(true);

  updateMenu();
}

export function hideMenu() {
  if (!wristMenu) return;

  menuIsVisible = false;
  wristMenu.entity.visible.set(false);
  wristMenu.entity.collidable.set(false);
}

export function isWristMenuEntity(entity: { nodeID?: number } | undefined) {
  if (!entity || !wristMenu) return false;

  return entity.nodeID === wristMenu.entity.nodeID;
}
