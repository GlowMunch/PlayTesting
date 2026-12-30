import { Color } from "../Yuu API/Basic Types/Color";

//Union Type restricts variables to allowed values
export type ColorName = "Blue" | "Red" | "Green" | "Yellow" | "Purple";

//Let allows variables to change later
let selectedColor: ColorName = "Blue";

//Sends value back to whatever calls on the function
export function setSelectedColor(color: ColorName) {
  selectedColor = color;
}

export function getSelectedColor(): ColorName {
  return selectedColor;
}

export function getSelectedColorValue(): Color {
  switch (selectedColor) {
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