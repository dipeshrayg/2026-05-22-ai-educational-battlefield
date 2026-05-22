/* AI Evolution Module
   Handles AI behavior management including adaptation, evaluation, and performance analysis.
*/

// Function to update AI behavior based on the player-defined strategy
function updateAIBehavior(strategy, gameState) {
    const { units, rules } = gameState;

    units.forEach(unit => {
        // Adjust unit properties based on player strategy
        switch (strategy.toLowerCase()) {
            case 'aggressive':
                unit.energy = Math.min(100, unit.energy + rules.evolutionRate * 10);
                unit.color = 'rgb(255, 0, 0)'; // Highlight aggression with red
                break;
            case 'defensive':
                unit.energy = Math.max(0, unit.energy - rules.evolutionRate * 5);
                unit.color = 'rgb(0, 0, 255)'; // Highlight defense with blue
                break;
            case 'balanced':
                unit.energy += rules.evolutionRate * 3;
                unit.color = 'rgb(0, 255, 0)'; // Highlight balance with green
                break;
            default:
                // Neutral strategy
                unit.energy += rules.evolutionRate * 2;
                unit.color = 'rgb(255, 255, 0)'; // Highlight neutral with yellow
                break;
        }
    });
}

// Function to evaluate the performance of AI units
function evaluatePerformance(units) {
    return units.map(unit => ({
        energy: unit.energy,
        isHealthy: unit.energy > 50,
    }));
}

// Function to adapt rules dynamically based on player actions
function adaptRules(playerActions, gameState) {
    const { rules } = gameState;

    // Example adaptation based on player actions
    if (playerActions.includes('increase-evolution-rate')) {
        rules.evolutionRate += 0.01; // Increase evolution rate
    }

    if (playerActions.includes('reduce-interaction-range')) {
        rules.interactionRange = Math.max(10, rules.interactionRange - 5); // Decrease interaction range
    }
}

// Function to analyze AI unit behaviors and provide feedback
function analyzeBehavior(units) {
    let aggressiveCount = 0;
    let defensiveCount = 0;
    let balancedCount = 0;

    units.forEach(unit => {
        const [r, g, b] = unit.color
            .match(/\d+/g)
            .map(Number);

        if (r > g && r > b) {
            aggressiveCount++;
        } else if (b > g) {
            defensiveCount++;
        } else if (g > r && g > b) {
            balancedCount++;
        }
    });

    return {
        aggressiveCount,
        defensiveCount,
        balancedCount,
        totalUnits: units.length,
    };
}

// Export module functions to be used in other scripts
// Note: This is for documentation purposes; actual script is loaded via HTML script tags
// export { updateAIBehavior, evaluatePerformance, adaptRules, analyzeBehavior };