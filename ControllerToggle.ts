import { Vector3 } from "./Yuu API/Basic Types/Vector3";
import { inWorldConsole } from "./Yuu API/Console";
import { registerStart } from "./Yuu API/RegisterStart";

registerStart(start);
function start() {
  inWorldConsole.visible(true, new Vector3(0, 1.5, -1.5));

  console.log('Hello World!');
  console.log("Controller Menu started.");
  Godot.events.onControllerInput(onControllerInput);

}

let lastLoggedInputs: ControllerButtonPressed[] = [];

function onControllerInput(inputsPressed: ControllerButtonPressed[]) {
  const changed =
    inputsPressed.length !== lastLoggedInputs.length ||
    inputsPressed.some(button => !lastLoggedInputs.includes(button));

  if (changed) {
    console.log("Controller inputs detected:", inputsPressed);
    lastLoggedInputs = [...inputsPressed];
  }
}