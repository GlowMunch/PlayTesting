// import { Color } from "./Yuu API/Basic Types/Color";
// import { Quaternion } from "./Yuu API/Basic Types/Quaternion";
// import { Vector3 } from "./Yuu API/Basic Types/Vector3";
// import { Player } from "./Yuu API/Player";
// import { Events } from "./Yuu API/Events";
// import { Entity } from "./Yuu API/Entity/Entity";
// import { spawnPrimitive } from "./Yuu API/SpawnPrimitive";
// import { registerStart } from "./Yuu API/RegisterStart";
// import { Controller } from "./Yuu API/Controller";
// import { registerShapeButton } from "./ShapeSelection";


// registerStart(start);

// let menuPanel: Entity;
// let menuButton1: Entity;
// let menuButton2: Entity;
// let menuButton3: Entity;
// let menuIsVisible = false;

// function setMenuVisible(visible: boolean) {
//   menuIsVisible = visible;

//   menuPanel.visible.set(visible);
//   menuButton1.visible.set(visible);
//   menuButton2.visible.set(visible);
//   menuButton3.visible.set(visible);

//   if (visible) {
//     updateMenu();
//   } else {
//     // Move buttons and their colliders out of reach
//     const hiddenPosition = new Vector3(0, -100, 0);

//     menuPanel.pos = hiddenPosition;
//     menuButton1.pos = hiddenPosition;
//     menuButton2.pos = hiddenPosition;
//     menuButton3.pos = hiddenPosition;
//   }
// }

// function start() {
//   menuPanel = spawnPrimitive.cube(
//     Vector3.zero,
//     new Vector3(0.18, 0.1, 0.012),
//     Quaternion.one,
//     Color.blue,
//     1,
//     false,
//     "Animated",
//     undefined,
//   );

//   // Menu buttons
//   menuButton1 = createButton();
//   menuButton2 = createButton();
//   menuButton3 = createButton();

//   registerShapeButton("Sphere", menuButton1);
//   registerShapeButton("Cone", menuButton2);
//   registerShapeButton("Cube", menuButton3);

//   setMenuVisible(false);

//   Controller.subscribe("leftGrip", "Pressed", () => {
//     setMenuVisible(true);
//   });

//   Controller.subscribe("leftGrip", "Released", () => {
//     setMenuVisible(false);
//   });

//   Events.onPhysicsUpdate(updateMenu);
// }

// function createButton(): Entity {
//   return spawnPrimitive.cube(
//     Vector3.zero,
//     new Vector3(0.035, 0.035, 0.018),
//     Quaternion.one,
//     Color.green,
//     1,
//     true,
//     "Animated",
//     undefined,
//   );
// }

// function updateMenu() {
//   if (!menuIsVisible) return;
//   const handPosition = Player.leftHand.position.get();
//   const handRotation = Player.leftHand.rotation.get();
//   const handUp = Player.leftHand.up.get();
//   const handRight = Player.leftHand.right.get();
//   const handForward = Player.leftHand.forward.get();

//   if (!handPosition || !handRotation || !handUp || !handRight || !handForward) {
//     return;
//   }

//   // Position the -Wrist
//   const menuPosition = handPosition
//     .add(handUp.multiply(0.07))
//     .add(handForward.multiply(0.025));

//   // Rotate the menu with the controller
//   menuPanel.pos = menuPosition;
//   menuPanel.rot = handRotation;

//   // Position the buttons across the panel
//   menuButton1.pos = menuPosition
//     .add(handRight.multiply(-0.055))
//     .add(handForward.multiply(-0.012));

//   menuButton2.pos = menuPosition.add(handForward.multiply(-0.012));

//   menuButton3.pos = menuPosition
//     .add(handRight.multiply(0.055))
//     .add(handForward.multiply(-0.012));

//   menuButton1.rot = handRotation;
//   menuButton2.rot = handRotation;
//   menuButton3.rot = handRotation;
// }
