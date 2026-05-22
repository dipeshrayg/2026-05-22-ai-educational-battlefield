# AI Educational Battlefield

## Overview
AI Educational Battlefield is an innovative browser-based strategy game where players compete using AI-driven units on an abstract battlefield. The game combines real-time strategy mechanics with educational elements, allowing players to explore the principles of AI evolution and dynamic strategy adaptation.

### Features
- **Evolving AI Behavior**: Units adapt dynamically based on player-defined strategies.
- **Real-Time Strategy**: Immediate feedback is provided as player actions influence AI evolution.
- **Educational Gameplay**: Interactive tooltips explain strategic principles and AI behavior in real-time.
- **Responsive Design**: The game is accessible across a range of devices, offering a seamless experience.

---

## How to Run
1. Clone the repository:
    ```bash
    git clone https://github.com/your-repo/ai-educational-battlefield.git
    ```

2. Open the `index.html` file in your browser:
    - No setup or dependencies are required.
    - The game runs entirely in the browser.

---

## Controls
### Buttons
- **Start Game**: 
    - Initializes the game and populates the battlefield with AI units.
    - Updates the game canvas with the current state.

- **Reset Game**: 
    - Clears the game state and resets the battlefield.
    - Removes all units and tooltips from the canvas and controls.

### Inputs
- **Strategy Input**: 
    - Allows entry of player-defined strategies (e.g., `aggressive`, `defensive`, `balanced`).
    - Updates AI behaviors dynamically based on the input.
    - Displays educational tooltips explaining the impact of the strategy.

---

## Gameplay Demonstrations
### Strategic Input
1. Enter a strategy (e.g., `aggressive`) into the **Strategy Input** box.
2. Observe the change in unit behavior:
    - Units become red, indicating aggressive behavior.
    - Tooltips explain how the strategy affects unit energy.
3. Try other strategies (e.g., `defensive`, `balanced`) to explore their effects.

### AI Evolution
- Units evolve periodically based on game rules.
- Colors and energy levels of units change as they adapt to the chosen strategy.

### Educational Feedback
- The tooltip dynamically updates with strategy explanations and feedback.
- Analyze AI behaviors using the explanations provided.

---

## What It Demonstrates
### Concepts
1. **Dynamic Rule Evolution**: The game adapts rules in real-time based on player actions.
2. **AI Behavior Management**: Units display adaptive behavior modeled on player strategies.
3. **Strategic Principles**: Players learn through interactive tooltips that explain game mechanics.

### Algorithms
- **AI Evolution Mechanism**: Periodically evolves units based on predefined rules.
- **Player Strategy Analysis**: Adjusts unit behavior dynamically based on input strategies.
- **Dynamic Rule Adaptation**: Modifies evolution speed and interaction ranges based on gameplay.

---

## Verification Criteria
1. **Game Initialization**: 
    - The game starts without errors.
    - A populated battlefield is rendered on the canvas.

2. **AI Evolution**:
    - Units evolve based on player strategies and predefined rules.
    - Visual feedback (color, energy) represents evolution.

3. **Educational Tooltips**:
    - Tooltips dynamically update to reflect strategy impacts.
    - Explanations are accurate and enhance player understanding.

4. **Reset Function**:
    - Clears the battlefield and resets the game state.
    - Removes all tooltips and restarts the gameplay loop.

---

## Credits
- **Development Team**: [Your Team Name]
- **Technologies Used**: HTML, CSS, JavaScript
- **Year of Release**: 2023

---

## License
This project is licensed under the [MIT License](LICENSE).