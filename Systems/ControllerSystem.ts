import { Controller } from "../Yuu API/Controller";
import { registerStart } from "../Yuu API/RegisterStart";

import {
  triggerPressed,
  triggerReleased,
  leftTriggerPressed,
  leftTriggerReleased,
  updateShape,
} from "./ShapeSystem";

import {
  showMenu,
  hideMenu,
} from "./WristMenu";

registerStart(start);

function start() {
  Controller.subscribe("leftGrip", "Pressed", showMenu);
  Controller.subscribe("leftGrip", "Released", hideMenu);

  Controller.subscribe("rightTrigger", "Pressed", triggerPressed);
  Controller.subscribe("rightTrigger", "Update", updateShape);
  Controller.subscribe("rightTrigger", "Released", triggerReleased);

  Controller.subscribe("leftTrigger", "Pressed", leftTriggerPressed);
  Controller.subscribe("leftTrigger", "Update", updateShape);
  Controller.subscribe("leftTrigger", "Released", leftTriggerReleased);
}