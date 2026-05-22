const UNIT_RADIUS = 10;
const GRID_SIZE = 20;
const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 600;

// Initialize game state
function initializeGame() {
    const gameState = {
        units: [],
        rules: {
            evolutionRate: 0.1,
            interactionRange: 50,
        },
    };

    // Populate initial units
    for (let i = 0; i < GRID_SIZE; i++) {
        gameState.units.push(createUnit());
    }

    return gameState;
}

// Reset game state
function resetGameState() {
    return initializeGame(); // Initialize new game state with new units
}

// Create a unit with random position and initial properties
function createUnit() {
    return {
        x: Math.random() * CANVAS_WIDTH,
        y: Math.random() * CANVAS_HEIGHT,
        color: `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`,
        energy: Math.random() * 100,
    };
}

// Render the game state on canvas
function renderGame(context, gameState) {
    // Clear canvas
    context.fillStyle = '#333';
    context.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Render each unit
    if (gameState.units) {
        gameState.units.forEach(unit => {
            context.beginPath();
            context.arc(unit.x, unit.y, UNIT_RADIUS, 0, Math.PI * 2);
            context.fillStyle = unit.color;
            context.fill();
            context.closePath();
        });
    }
}

// Handle unit evolution based on game rules
function evolveUnits(gameState) {
    const { units, rules } = gameState;

    units.forEach(unit => {
        // Adjust unit properties based on evolution rules
        unit.energy = Math.min(100, unit.energy + rules.evolutionRate * Math.random() * 10);

        // Example: change color as energy grows
        const green = Math.min(255, Math.floor(unit.energy));
        unit.color = `rgb(0, ${green}, 0)`;
    });
}

// Handle player interaction effects
function handlePlayerInteraction(gameState, strategy) {
    const { units } = gameState;

    // Modify units based on player-defined strategy
    units.forEach(unit => {
        if (strategy === 'aggressive') {
            unit.energy = Math.min(100, unit.energy + 5);
        } else if (strategy === 'defensive') {
            unit.energy = Math.max(0, unit.energy - 3);
        } else if (strategy === 'balanced') {
            unit.energy += 1;
        }
    });
}

// Periodic game state update loop
function updateGameState(gameState) {
    evolveUnits(gameState);
}
