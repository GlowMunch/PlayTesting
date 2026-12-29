
# VR Scaling Shapes – Systems

## Overview

The Systems folder contains the main gameplay systems for the Playground project.

The systems handle:
- VR controller input.
- Hand raycasting and aiming.
- Creating and scaling shapes.
- Selecting different shape types.
- Showing and hiding the wrist menu.
- Grabbing, moving, and throwing objects.

Each system has a separate responsibility to keep the project organised and make future features easier to add.

## System Files

### 1. `ControllerSystem.ts`

**Purpose:** Handles VR controller input and connects controller actions to the other systems.

Responsibilities:
- Subscribes to controller button events.
- Handles right trigger input for creating and enlarging shapes.
- Handles left trigger input for shrinking shapes.
- Handles right grip input for grabbing and throwing objects.
- Handles left grip input for showing and hiding the wrist menu.
- Calls the appropriate functions in the other systems.

This file acts as the main connection between controller input and gameplay functionality.

### 2. `RaySystem.ts`

**Purpose:** Handles raycasting from the VR controllers.

Responsibilities:
- Creates the visual pointers for both controller rays.
- Creates preview spheres at the ray endpoints.
- Performs directional raycasts.
- Tracks the position where each ray hits.
- Stores raycast information in `rightRayCastData` and `leftRayCastData`.

Important exports:

| Export | Purpose |
|---|---|
| `RayCastData` | Type describing raycast information |
| `rightRayCastData` | Stores right-hand ray information |
| `leftRayCastData` | Stores left-hand ray information |
| `drawRayCast()` | Performs a raycast and updates its visuals |

The raycast distance is currently 3.5 units.

**NOTE**
This could be implemented as a base feature in the API but was made to help with visualization for these projects.

### 3. `ShapeSystem.ts`

**Purpose:** Manages the creation and scaling of shapes.

Responsibilities:
- Creates spheres, cones, and cubes... for now.
- Tracks shapes created by the system.
- Records the type of each created shape.
- Allows the right trigger to create and enlarge shapes.
- Allows the left trigger to shrink shapes.
- Converts newly created shapes into Physics objects when creation is finished.
- Restores the appropriate collider when an object is released.

Important functions:

| Function | Purpose |
|---|---|
| `triggerPressed()` | Starts creating or enlarging a shape |
| `triggerReleased()` | Finishes shape creation |
| `leftTriggerPressed()` | Starts shrinking a shape |
| `leftTriggerReleased()` | Stops shrinking |
| `updateShape()` | Updates growth and shrinking |
| `getTrackedShape()` | Finds a shape belonging to the system |
| `restoreShapePhysics()` | Restores physics and the appropriate collider |

The system uses `nodeID` to identify shapes rather than relying on object reference equality.

### 4. `ShapeSelection.ts`

**Purpose:** Stores the currently selected shape type.

Available shapes as of 12.29.26 :
- Sphere
- Cone
- Cube

Responsibilities:
- Stores the currently selected shape.
- Allows other systems to change the selection.
- Provides the selected shape type when creating a new shape.
- Associates wrist menu buttons with their corresponding shape types.

Important functions:

| Function | Purpose |
|---|---|
| `setSelectedShape()` | Changes the selected shape |
| `getSelectedShape()` | Returns the current selection |
| `registerShapeButton()` | Associates a menu button with a shape |
| `getShapeForButton()` | Identifies which shape a menu button represents |

The selected shape remains active after the wrist menu is hidden.

### 5. `WristMenu.ts`

**Purpose:** Creates and manages the shape-selection wrist menu.

Responsibilities:
- Creates the wrist menu panel.
- Creates selectable shape buttons.
- Positions the menu relative to the left wrist.
- Shows the menu when requested.
- Hides the menu when requested.
- Identifies whether a raycast hit one of its menu buttons.

The menu buttons have colliders so they can be selected using the right-hand ray.

When hidden, the menu is moved away from the playable area because setting an entity's visibility to false does not necessarily disable its collider.

### 6. `GrabSystem.ts`

**Purpose:** Allows the player to grab, move, and throw created shapes using the right-hand ray.

Responsibilities:
- Detects which shape the right-hand ray is pointing at.
- Checks that the object belongs to the tracked shapes collection.
- Records the object's grabbing distance and offset.
- Temporarily changes the grabbed object to Animated.
- Moves the object along the controller's ray.
- Calculates movement velocity.
- Restores the object's physics and collider when released.
- Applies velocity to the object to allow throwing.

Only shapes created by `ShapeSystem.ts` can be grabbed.

## Controller Controls

| Controller Input | Action |
|---|---|
| Left Grip – Press | Show wrist menu |
| Left Grip – Release | Hide wrist menu |
| Right Trigger – Press | Create a shape or select an existing shape |
| Right Trigger – Hold | Grow the selected target or newly created shape |
| Right Trigger – Release | Finish creating a shape |
| Left Trigger – Press | Select an existing shape for shrinking |
| Left Trigger – Hold | Shrink the selected shape |
| Left Trigger – Release | Stop shrinking |
| Right Grip – Press | Grab the shape targeted by the right-hand ray |
| Right Grip – Hold | Move the grabbed shape |
| Right Grip – Release | Drop and throw the shape |

## System Communication

The systems work together through imports and exported functions.

```text
                 ControllerSystem
                        |
          +-------------+-------------+
          |             |             |
       RaySystem    ShapeSystem    WristMenu
                        |             |
                 ShapeSelection       |
                        |
                    GrabSystem
                        |
                    RaySystem
```

The general workflow is:

1. `ControllerSystem` receives controller input.
2. `RaySystem` determines what the controller is pointing at.
3. `ShapeSystem` handles shape creation and scaling.
4. `ShapeSelection` determines which shape should be created.
5. `WristMenu` manages the shape-selection interface.
6. `GrabSystem` handles grabbing and throwing existing shapes.

## Project Initialisation

The system modules must be imported before `runStart()` is called so their `registerStart()` functions can register their startup routines.

Example imports in `HelloWorld.ts`:

```ts
import "./Systems/WristMenu";
import "./Systems/RaySystem";
import "./Systems/ShapeSystem";
import "./Systems/GrabSystem";
import "./Systems/ControllerSystem";
```

The project entry point calls:

```ts
import { runStart } from "./Yuu API/RegisterStart";

runStart();
```

Keep the existing project startup structure intact.

## Future Improvements

Possible features to add later:

- Rotate objects while grabbing.
- Launch System.
- Two-handed object manipulation.
- More precise throwing physics.
- Snap objects to surfaces.
- Duplicate existing shapes.
- Delete selected shapes.
- Add more primitive shapes.
- Save and load created objects.
- Add sculpting and mesh editing tools.

