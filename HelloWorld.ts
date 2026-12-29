import { Vector3 } from "./Yuu API/Basic Types/Vector3";
import { inWorldConsole } from "./Yuu API/Console";
import { registerStart } from "./Yuu API/RegisterStart";


// Example file, feel free to rename and make your own scripts (do not use Main.ts as it could break a lot of basic Yuu API features)
registerStart(start);
function start() {
  inWorldConsole.visible(true, new Vector3(0, 1.5, -1.5));

  console.log(`Welcome to the Playground! Currently testing resizing shapes.
  Press and hold rightTrigger to create and enlage shape,
  leftTrigger to shrink shape and controller menu(leftGrip) for shape selector :)
  Grab created objects using rightGrip`);

}